const EntityVersion =
  require(
    '../models/EntityVersion'
  )

module.exports = async ({

  module,

  entity,

  entity_id,

  version,

  snapshot,

  change_type,

  changed_by,

}) => {

  await EntityVersion.create({

    module,

    entity,

    entity_id,

    version,

    snapshot,

    change_type,

    changed_by,

    changed_at:
      new Date(),

  })

}