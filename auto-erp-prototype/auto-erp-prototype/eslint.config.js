import react from 'eslint-plugin-react'
export default [{files:['src/app/**/*.{js,jsx}'],plugins:{react},languageOptions:{parserOptions:{ecmaFeatures:{jsx:true}},globals:{window:'readonly',document:'readonly'}},rules:{'no-undef':'error','no-unused-vars':'error','react/jsx-uses-vars':'error','react/jsx-uses-react':'error'}}]

