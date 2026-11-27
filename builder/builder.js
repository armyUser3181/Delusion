
// 간단하다

// 이것은 마스터
export class Builder {

    // 이것은 생성자
    constructor() {
        this.title_default = () => 'null';
        this.focus_default = () => new Array();
        this.value = {};
        this.value.lecode = new Map();
        this.value.title = this.title_default();
        this.value.focus = this.focus_default();
        this.count = 0;
        this.back = null;
    }

    set title(name) {
        this.value.title = name;
        this.value.focus = new Array();
    }

    set push(value) {
        this.value.focus.push(value);
    }

    get load() {
        this.back = [this.value.title, this.value.focus];
        this.value.lecode.set(...this.back);
        this.count += 1;
        return this.value.title;
    }

    get seek() {
        return this.back;
    }

    get list() {
        return [ ...this.value.lecode ];
    }

    get length() {
        return this.count;
    }

    get start() {
        system_prosses(this);
    }
    
}

/**
 * @param {Builder} builder 
 */
function system_prosses(builder) {
    /**
     * @type {Map<string, string} prog
     */
    const prog = builder.value.lecode;
    
}