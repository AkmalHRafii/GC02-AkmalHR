import fs from 'fs/promises';

let data = JSON.parse(await fs.readFile("./gc02-akmalhr/src/assets/item.json")).map((el) => {
    el.createdAt = el.updatedAt = new Date
    return el
})

function Pubsite1() {
    // let filterdata1 = data
}