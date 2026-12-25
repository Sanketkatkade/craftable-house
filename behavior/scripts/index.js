import { system, world } from "@minecraft/server";

system.beforeEvents.startup.subscribe(({ itemComponentRegistry }) => {
  itemComponentRegistry.registerCustomComponent("craftable_house:place_house", {
    onUse({ source: player }, { params }) {
      const { dimension, location, selectedSlotIndex } = player;
      system.run(() => {
        try {
          world.structureManager.place(params.structure, dimension, {
            x: location.x,
            y: location.y - 1,
            z: location.z,
          });
        } catch (error) {
          player.sendMessage({ translate: "craftable_house.place_failed" });
          console.warn(`Could not place ${params.structure}: ${error}`);
          return;
        }
        player.getComponent("inventory")?.container.setItem(selectedSlotIndex);
      });
    },
  });
});
