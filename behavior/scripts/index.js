import { world, system } from "@minecraft/server";
world.afterEvents.itemUse.subscribe(({ source: player, itemStack: item }) => {
  if (item.typeId.startsWith("sanket:")) {
    const inv = player.getComponent("inventory").container;
    inv.setItem(player.selectedSlotIndex,item.amount > 1 ? { ...item, amount: item.amount - 1 } : undefined);
    system.run(() =>world.structureManager.place(
        item.typeId.split(":")[1],
        player.dimension,
        { x: player.location.x, y: player.location.y - 1, z: player.location.z }
    ));
  }
});