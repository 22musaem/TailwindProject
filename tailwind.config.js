/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./**/*.html'],
  theme: {
    extend: {
      colors: {
        customColor1: '#242424',
        customColor2: '#1c1c1c',
        customColor3: '#e2336b',
        customColor4: '#fcac46',
        customColor5: '#ffffffad',
        
        
        
        
      },

      fontFamily: {
        customFontfam1: 'Poppins, sans-serif;'
      },

      width: {
        customWidth1: '300px',
        customWidth2: '140px',
        customWidth3: '75px',
        customWidth4: '70px',
        customWidth5: '250px',
         customWidth6: '27px',
        
      },

      height: {
        customHeight1: '75px',
        customHeight2: '70px',
        customHeight3: '35px',
        customHeight4: '415px',
        customHeight5: '27px',
        customHeight6: '344px',
      },

      outlineWidth: {
        customOutline1: '3px',
      },

      fontSize: {
        customFontSize1: '17px',
        customFontSize2: '28px',
        customFontSize3: '13px',
        customFontSize4: '14px',
      },

      borderRadius: {
        customRadius1: '10px',
      },

      padding:{
        customPadding1: '10px',
        customPadding2: '30px',
        customPadding3: '14px',
      },

      letterSpacing:{
        customSpacing1: '1px',
      },

      gap:{
        customGap: '10px',
      }



      
    
    },
  },
  plugins: [],
}

