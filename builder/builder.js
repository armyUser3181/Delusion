
// 간단하다




// 이것은 마스터
export class Builder {

    // 이것은 생성자
    constructor() {
        this.lecode = new Map();
        this.title = 'null';
        this.focus = new Array();
    }

    set title(name) {
        this.title = name;
        this.focus = new Array();
    }

    get load() {
        return this.title;
    }

    get seek() {

    }

    get list() {

    }

    get lentch() {

    }

    
}