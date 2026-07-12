const mongoose =
require("mongoose");

const BlockchainLog =
require("../models/BlockchainLog");

const generateSnapshotHash =
require("../utils/generateSnapshotHash");

async function run() {

  const logs =
  await BlockchainLog.find();

  for(const log of logs){

    log.snapshot_hash =
      generateSnapshotHash(
        log.payload
      );

    await log.save();

  }

  console.log("DONE");

  process.exit();

}

run();