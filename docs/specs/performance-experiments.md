# Performance Experiments

This document describes some different ways of structuring data storage with [automerge-repo](https://github.com/automerge/automerge-repo) in an effort to test what provides the best balance between performance and ease of use.

## Each record is a separate automerge document

This is the approach we've used so far for the Dones feature. It provides a separate automerge document for each individual record. This approach has some downsides because the developer needs to keep track of all of the documents and provide a way to index and search the records. We're currently using IndexedDB (and Dexie) to assist with this task but it does incur a fair amount of overhead.

## All records are stored as children of a single automerge document

This approach suggests that we could put all of the records for a feature within a single automerge document. We would still need to do some level of searching but it would be a relatively trivial task to load the array of objects all into memory and work from there.

We know that there have been significant improvments to automerge since we built the Dones feature and we're seeking to find the "tipping point" where a data set is no longer accommodated by this approach.

# Experiment Methodology

Each of the experiments above will be done against a common dataset to make an accurate comparison. The proposed initial data set will be in the form of DevResults Hours Tracking data. We can prepare a data set for import from our existing `devresults-hours` database or we could simply generate a data set of a desired size. The generation approach would allow us to easily scale the data up or down to find the limits of each approach.
