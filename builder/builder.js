
// 간단하다

// 이것은 마스터
export class Builder {

    // 이것은 생성자
    constructor() {
        this.title_default = () => 'null';
        this.focus_default = () => new Array();
        const file = {}, line = {};
        file.title = new Array();
        file.lecoder = new Map();
        file.tecoder = new Map();
        line.title = this.title_default();
        line.focus = this.focus_default();
        this.file = file;
        this.line = line;
        this.back = null;
    }

    set title(name) {
        this.line.title = name;
        this.line.focus = new Array();
    }

    set push(value) {
        this.line.focus.push(value);
    }

    get load() {
        this.back = [this.line.title, this.line.focus];
        this.file.title.push( this.line.title );
        this.file.lecoder.set(...this.back);
        return this.line.title;
    }

    get seek() {
        return this.back;
    }

    get list() {
        return [ ...this.file.lecoder ];
    }

    get length() {
        return this.file.title.length;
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
    const prog = builder.file.lecoder;
    
}