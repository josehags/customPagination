import { LightningElement, api, track } from "lwc";

export default class CustomPagination extends LightningElement {
    @track pagesToShow = [];
    @track isPreviousDisabled = true;
    @track isNextDisabled = true;
     @track totalpages = 1;

    _pageSize = 20;
    @api
    get pageSize() {
        return this._pageSize;
    }
    set pageSize(value) {
        const parsed = parseInt(value, 10);
        if (parsed !== this._pageSize) {
            this._pageSize = parsed;
            this.pagenumber = 1;
            this.recalculate();
        }
    }

    _pagenumber = 1;
    @api
    get pagenumber() {
        return this._pagenumber;
    }
    set pagenumber(value) {
        const parsed = parseInt(value, 10);
        if (parsed !== this._pagenumber) {
            this._pagenumber = parsed;
            this.updatePaginationState();
            this.setupPages();
        }
    }

    _totalRecords = 0;
    @api
    get totalRecords() {
        return this._totalRecords;
    }
    set totalRecords(value) {
        const parsed = parseInt(value, 10);
        if (parsed !== this._totalRecords) {
            this._totalRecords = parsed;
            this.recalculate();
        }
    }

    get pageSizeOptions() {
        const options = [
            { value: "5" },
            { value: "20" },
            { value: "50" },
            { value: "100" }
        ];

        return options.map(option => ({
            value: option.value,
            selected: option.value === String(this.pageSize)
        }));
    }

     get recordStart() {
        return this.totalRecords ? (this.pageSize * (this.pagenumber - 1)) + 1 : 0;
    }

      get recordEnd() {
        let end = (this.pageSize * (this.pagenumber - 1)) + this.pageSize;
        return end > this.totalRecords ? this.totalRecords : end;
    }

    recalculate() {
        this.totalpages = Math.max(1, Math.ceil(this.totalRecords / this.pageSize));
        this.updatePaginationState();
        this.setupPages();
    }


    updatePaginationState() {
        this.isPreviousDisabled = this.pagenumber === 1;
        this.isNextDisabled = this.pagenumber === this.totalpages;
    }

    setupPages() {
        const totalPagesToShow = 5;
        const pages = [];

        if (this.totalpages <= totalPagesToShow) {
            for (let i = 1; i <= this.totalpages; i++) {
                pages.push({
                    pageNumber: i,
                    className: i === this.pagenumber ? "slds-button slds-button_brand" : "slds-button",
                    isEllipsis: false
                });
            }
        } else {
            pages.push({ pageNumber: 1, className: this.pagenumber === 1 ? "slds-button slds-button_brand" : "slds-button", isEllipsis: false });

            if (this.pagenumber > 3) pages.push({ pageNumber: "...", className: "slds-button", isEllipsis: true });

            let startPage = Math.max(2, this.pagenumber - 1);
            let endPage = Math.min(this.totalpages - 1, this.pagenumber + 1);

            for (let i = startPage; i <= endPage; i++) {
                pages.push({ pageNumber: i, className: i === this.pagenumber ? "slds-button slds-button_brand" : "slds-button", isEllipsis: false });
            }

            if (this.pagenumber < this.totalpages - 2) pages.push({ pageNumber: "...", className: "slds-button", isEllipsis: true });

            pages.push({ pageNumber: this.totalpages, className: this.pagenumber === this.totalpages ? "slds-button slds-button_brand" : "slds-button", isEllipsis: false });
        }

        this.pagesToShow = [...pages];
    }

    notifyParent() {
        this.dispatchEvent(new CustomEvent("pagechange", {
            detail: { pageSize: this.pageSize, pagenumber: this.pagenumber }
        }));
    }

    handlePreviousPage() {
        if (this.pagenumber > 1) {
            this.pagenumber--;
            this.notifyParent();
        }
    }

    handleNextPage() {
        if (this.pagenumber < this.totalpages) {
            this.pagenumber++;
            this.notifyParent();
        }
    }

    handlePageClick(event) {
        this.pagenumber = parseInt(event.currentTarget.dataset.page, 10);
        this.notifyParent();
    }

    handlePageSizeChange(event) {
        this.pageSize = parseInt(event.target.value, 10);
        this.pagenumber = 1;
        this.notifyParent();
    }
}