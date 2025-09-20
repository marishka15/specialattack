const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
	{
    files: ['src/**/*.js'],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: {
				...globals.browser,
			},
		},
	rules: {
      	semi: ['error', 'always'],           
      	quotes: ['error', 'single'],        
	  	'no-unused-vars': 'warn',
    }
	},
	 {
    files: ['__test__/**/*.js', 'tests/**/*.js'],
    	languageOptions: {
      	ecmaVersion: 2022,
      	sourceType: 'module',
      	globals: {
        	...globals.jest, 
      	},
    },
    rules: {
      'no-undef': 'error',
    },
  },

  {
    ignores: ['dist/', 'node_modules/', 'coverage/', '*.config.js',]
  }
];
