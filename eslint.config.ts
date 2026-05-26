import { globalIgnores } from 'eslint/config';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import pluginVue from 'eslint-plugin-vue';
import pluginOxlint from 'eslint-plugin-oxlint';
import stylistic from '@stylistic/eslint-plugin';

export default defineConfigWithVueTs(
    {
        name: 'app/files-to-lint',
        files: ['**/*.{vue,ts,mts,tsx}'],
    },

    globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

    ...pluginVue.configs['flat/essential'],
    vueTsConfigs.recommended,

    ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

    {
        plugins: {
            '@stylistic': stylistic
        },
        rules: {
            '@stylistic/quotes': ['error', 'single'],
            '@stylistic/semi': 'error',
            'vue/script-indent': ['error', 4, {
                'baseIndent': 1,
            }],
            'vue/html-indent': ['error', 4],
        },
    },
);

