# Development

| Folder | Content |
|---|---|
| `behavior` | Items, recipes, structures and the script |
| `resource` | Icons and text |
| `docs` | Guides |

## Add a house

1. Save the structure as `behavior/structures/sanket/<id>.mcstructure`.
2. Copy an item in `behavior/items` and change its identifier, name, icon and `structure` value.
3. Copy a recipe in `behavior/recipes` and give it a pattern no other recipe uses.
4. Add the icon to `resource/textures/items` and to `item_texture.json`.
5. Add the name to `resource/texts/en_US.lang`.

## Release

Raise the version in both manifests and add a section to `CHANGELOG.md`. A push builds the `.mcaddon` and publishes the release for that version.

## Branches

`main` is always for the latest Minecraft version. When an update needs different code, the old `main` is renamed to its game version.
