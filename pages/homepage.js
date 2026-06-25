export class Homepage{

    constructor(page){
        this.page=page;
        this.getSortDropdown=page.locator('[data-test="product-sort-container"]')
        this.getInventoryItemName=page.locator('[data-test="inventory-item-name"]')
        this.getInventoryItemPrice=page.locator('[data-test="inventory-item-price"]')
        this.getTwitterLoc=page.locator('[data-test="social-twitter"]')
        this.getFaceBookLoc=page.locator('[data-test="social-facebook"]')
        this.getLinkdln=page.locator('[data-test="social-linkedin"]')
    }

    

}