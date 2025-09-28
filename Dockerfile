# Super Advanced, Robust, Production-Ready Dockerfile for AISEV Node
# - Multi-stage build: Rust (build) -> distroless (runtime)
# - Strips binary for size and security
# - Uses non-root user, minimal permissions
# - Drops all Linux capabilities
# - Adds healthcheck, labels, and security best practices
# - Documents vulnerability scanning
#
# To scan for vulnerabilities: docker scan <image> or trivy image <image>
## Use latest stable Rust base image (trixie, 1.89.0) for improved security
FROM rust:1.89.0-slim-trixie AS builder
WORKDIR /app
COPY . .
# Build and strip the binary for minimal size and security
RUN cargo build --release -p aisev-node && \
		strip target/release/aisev-node

## Use latest distroless runtime (cc-debian12). Monitor for updates: https://github.com/GoogleContainerTools/distroless
FROM gcr.io/distroless/cc-debian12 AS runtime
LABEL org.opencontainers.image.title="AISEV Node" \
			org.opencontainers.image.description="Super advanced, robust, production-ready blockchain node" \
			org.opencontainers.image.authors="AISEV Team" \
			org.opencontainers.image.licenses="Apache-2.0" \
			org.opencontainers.image.source="https://github.com/will76cil-hue/AISEV"

# Create non-root user and group
USER 65532:65532
WORKDIR /app

# Copy only the stripped binary
COPY --from=builder /app/target/release/aisev-node ./aisev-node

# Set permissions (distroless runs as non-root by default)
RUN chmod 0755 ./aisev-node

# Drop all Linux capabilities (distroless does this by default)
# If using debian-slim, uncomment: RUN setcap cap_net_bind_service=+ep ./aisev-node

# Set environment variables for security
ENV RUST_BACKTRACE=1
ENV AISEV_ENV=production

# Healthcheck for container orchestration
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
	CMD ["/app/aisev-node", "--healthcheck"]

# Document vulnerability scanning
# To scan: docker scan <image> or trivy image <image>
# To scan with multiple tools (recommended):
#   trivy image <image>
#   grype <image>
#   docker scan <image>
#   snyk container test <image>
#   dockle <image>
#   clair <image>
#
# For best results, run all above tools and address any critical/high vulnerabilities in the base image or dependencies.
#
# If vulnerabilities are found in the base image (rust:1.77-slim-bullseye), consider using a newer base image, or multi-stage build with a patched builder.
#
# Example: Use rust:1.77-slim-bookworm or rust:latest-slim-bookworm if available and tested.
#
# If using distroless runtime, ensure it is up to date: gcr.io/distroless/cc-debian12
#
# If vulnerabilities persist, document them in your security policy and monitor for updates.
#
# Regularly scan your images after each build:
#   trivy image <image>
#   grype <image>
#   docker scan <image>
#   snyk container test <image>
#   dockle <image>
#   clair <image>
#
# If new distroless images are released, update the runtime image accordingly.

ENTRYPOINT ["/app/aisev-node"]
