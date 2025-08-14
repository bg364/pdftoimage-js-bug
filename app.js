import { pdfToImg } from 'pdftoimg-js';

async function app() {
    const result = await pdfToImg('test.pdf');
    console.log(result);
}

app();
