# Osuny Loading Images

## Installation

### Ajouter le submodule

```
cd themes
git submodule add git@github.com:osunyorg/osuny-plugin-loading-images.git
```

### Appeler le plugin

Dans `config/_default/config.yaml` :
```yaml
theme:
  - osuny-plugin-loading-images
  - osuny
```

### Appeler le fichier

Dans `assets/sass/main.sass` : 

```sass
@import "_theme/hugo-osuny"
@import "osuny-plugin-loading-images"
```

L'import du plugin doit venir après celui du thème.

### Options

```
params:
  osuny-plugin-burger-menu:
    menu:
      id: burger
```

