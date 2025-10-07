// metro.config.js
const { getDefaultConfig } = require('@expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '..'); // carpeta AIDEL

const config = getDefaultConfig(projectRoot);

// Ver directorios fuera de la app (monorepo)
config.watchFolders = [workspaceRoot];

// Habilitar resolución de symlinks
config.resolver.unstable_enableSymlinks = true;

// Asegurar rutas de node_modules (app y monorepo)
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

module.exports = config;
