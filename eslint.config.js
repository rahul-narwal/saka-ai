import js from '@eslint/js';
import tseslint from 'typescript-eslint';
export default tseslint.config({ignores:['dist/**','dist-electron/**','node_modules/**']},js.configs.recommended,...tseslint.configs.recommended,{languageOptions:{globals:{console:'readonly',window:'readonly',document:'readonly',setTimeout:'readonly'}}});
