import fs from 'fs';
import path from 'path';

const pngPath = path.resolve('client/public/KM.png');
const svgPath = path.resolve('client/public/km.svg');

try {
    const pngBuffer = fs.readFileSync(pngPath);
    const base64Image = pngBuffer.toString('base64');

    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="100" height="100" viewBox="0 0 100 100">
  <image width="100" height="100" href="data:image/png;base64,${base64Image}"/>
</svg>`;

    fs.writeFileSync(svgPath, svgContent);
    console.log('Successfully converted KM.png to km.svg');
} catch (error) {
    console.error('Error converting file:', error);
}
