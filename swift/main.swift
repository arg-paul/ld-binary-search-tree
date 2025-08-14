#!/usr/bin/swift
import Foundation

struct Movie: Decodable {
  let id: String
  let title: String
  let vote_average: String
  let vote_count: String
  let status: String
  let release_date: String
  let revenue: String
  let runtime: String
  let adult: String
  let backdrop_path: String
  let budget: String
  let homepage: String
  let imdb_id: String
  let original_language: String
  let original_title: String
  let overview: String
  let popularity: String
  let poster_path: String
  let tagline: String
  let genres: String
  let production_companies: String
  let production_countries: String
  let spoken_languages: String
  let keywords: String
}

func parseFile() -> [Movie] {
  let file = "../movies.json"
  let path = URL(fileURLWithPath: file)
  if let data = try? String(contentsOf: path).data(using: .utf8) {
    if let movies = try? JSONDecoder().decode([Movie].self, from: data) {
      return movies
    } else {
      return []
    }
  } else {
    return []
  }
}

print("Reading file...")
let movies = parseFile()
