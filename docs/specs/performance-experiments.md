# Performance experiments

This document describes some different ways of structuring data storage with [automerge-repo](https://github.com/automerge/automerge-repo) in an effort to test what provides the best balance between performance and ease of use.

## Each entry is a separate automerge document

In our very first experiments with Automerge (before version 1 & before it was rewritten in Rust) we ran into performance issues with documents containing more than 1000 or so nodes, so we internalized the idea that you want to have lots of little documents rather than one big document.

This is the approach we've used so far for the dones feature - each done is a document.

This approach has some downsides:

- For queries we need an index so we don't have to materialize every document on every load. With the dones, we're using IndexedDB/Dexie (e.g. to pull up one week's worth of dones). This works, but it means we have to persist to copies of the dataset, and then we have to jump through some hoops to keep that up to date.
- In the hours app, we'd need a way to persist and incrementally build summary views and reports (map/reduce?)

## All entries are stored in one (or a few) documents

With an in-memory dataset - even a large one - Javascript should be able to execute any queries we might want to do, on the fly, with reasonable performance. So if Automerge can handle our entire hours dataset in one (or a few) documents, that would be preferable.

(See [this Discord thread](https://discord.com/channels/1200006940210757672/1233444725436973116) for a recent conversation on this topic between Herb and the Automerge team).

# Experiment methodology

Each of the experiments above will be done against a common dataset to make an accurate comparison.

Our base case can be the actual data we have so far - the accumulated historical hours dataset over the last 5 years or so.

We can also just generate dummy data in order to assess performance with datasets of specific sizes.
