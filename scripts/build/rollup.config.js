/* Upstream @Author: tackchen */
import {readFileSync} from 'fs';
import {nodeResolve} from '@rollup/plugin-node-resolve';
import {babel} from '@rollup/plugin-babel';
import dts from 'rollup-plugin-dts';
import typescript from 'rollup-plugin-typescript2';
import yaml from '@rollup/plugin-yaml';
import commonjs from '@rollup/plugin-commonjs';
import {uglify} from 'rollup-plugin-uglify';
import packageInfo from '../../package.json';

const {
  resolveRootPath,
} = require('./utils');

const extensions = ['.ts', '.d.ts', '.js'];

const inputFile = resolveRootPath('src/index.ts');

const license = readFileSync(resolveRootPath('LICENSE'), 'utf8').trimEnd();
const banner = `/*!\n * Includes code from theajack/disable-devtool (tackchen).\n${license}\n */`;

const config = [
  {
    // 编译typescript, 生成 js 文件
    input: inputFile,
    output: {
      file: resolveRootPath('npm/unable-devtool.min.js'),
      format: 'umd',
      name: 'UnableDevtool',
      banner,
    },
    plugins: [
      uglify({output: {comments: /^!/}}),
      commonjs(),
      yaml(),
      typescript(),
      nodeResolve({
        extensions,
      }),
      babel({
        exclude: 'node_modules/**',
        extensions,
      }),
    ],
    // sourceMap: true,
    external: packageInfo.dependencies,
  },
  {
    // 生成 .d.ts 类型声明文件
    input: inputFile,
    output: {
      file: resolveRootPath('npm/index.d.ts'),
      format: 'es',
      banner,
    },
    plugins: [dts()],
  },
];

export default config;


