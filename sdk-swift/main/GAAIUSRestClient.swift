// GAAIUS MEGACHAIN Swift SDK
// Example: GAAIUSRestClient.swift
// Additive import for GAAIUS MEGACHAIN

import Foundation

public class GAAIUSRestClient {
    let baseURL: URL
    let session: URLSession
    
    public init(baseURL: URL) {
        self.baseURL = baseURL
        self.session = URLSession.shared
    }
    
    public func get(path: String, completion: @escaping (Data?, URLResponse?, Error?) -> Void) {
        let url = baseURL.appendingPathComponent(path)
        let task = session.dataTask(with: url, completionHandler: completion)
        task.resume()
    }
    // Add more methods as needed...
}
