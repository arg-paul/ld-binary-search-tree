import fs from "node:fs";
import readline from "node:readline";
import json from "big-json";
import {
  BinarySearchTree,
  EQUAL_TO,
  GREATER_THAN,
  LESS_THAN,
} from "./BinarySearchTree.mjs";
import { linearSearch } from "./LinearSearch.mjs";

interface Movie {
  id: string;
  title: string;
  vote_average: string;
  vote_count: string;
  status: string;
  release_date: string;
  revenue: string;
  runtime: string;
  adult: string;
  backdrop_path: string;
  budget: string;
  homepage: string;
  imdb_id: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: string;
  poster_path: string;
  tagline: string;
  genres: string;
  production_companies: string;
  production_countries: string;
  spoken_languages: string;
  keywords: string;
}

const comparator = (a: string, b: string) => {
  if (a === b) {
    return EQUAL_TO;
  }

  for (let i = 0; i < a.length; i++) {
    if (b[i] === undefined) {
      return GREATER_THAN;
    }
    const aCode = a.charCodeAt(i);
    const bCode = b.charCodeAt(i);
    if (aCode < bCode) {
      return LESS_THAN;
    } else if (aCode > bCode) {
      return GREATER_THAN;
    }
  }
  return LESS_THAN;
};

console.log("Reading file...");
const file = fs.createReadStream("../../movies.json");
const parseStream = json.createParseStream();

parseStream.on("data", async function (data: Movie[]) {
  console.log("Building binary search tree...");
  const binarySearchTree = new BinarySearchTree(comparator);
  data.forEach((movie: Movie) => binarySearchTree.insert(movie.title, movie));

  const search = (searchTerm: string) => {
    console.log("linear search started...");
    const linearStart = performance.now();
    linearSearch(searchTerm, data);
    const linearEnd = performance.now();

    console.log("Binary tree search started...");
    const binaryStart = performance.now();
    const result: Movie = binarySearchTree.search(searchTerm);
    const binaryEnd = performance.now();

    return {
      linear: {
        start: linearStart,
        end: linearEnd,
        total: linearEnd - linearStart,
      },
      binarySearchTree: {
        start: binaryStart,
        end: binaryEnd,
        total: binaryEnd - binaryStart,
      },
      result,
    };
  };

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const getSearchTerm = () => {
    return new Promise((resolve) => {
      rl.question("Search: ", (line) => {
        resolve(line);
      });
    });
  };

  while (true) {
    const line = await getSearchTerm();
    const { linear, binarySearchTree, result } = search(line as string);
    console.log(
      `${result.title} (${result.release_date}) - ${result.overview}`
    );
    console.log(`\nLinear search took ${linear.total} ms`);
    console.log(`Binary search tree took ${binarySearchTree.total} ms\n`);
    console.log(
      `Linear search took ${(linear.total - binarySearchTree.total).toFixed(
        5
      )} ms longer\n`
    );
  }
});

file.pipe(parseStream);
