
// 간단하다

/**
 * @typedef {object} BuilderFile
 * @property {string[]} title
 * @property {Map<string, string[]>} lecoder
 * @property {Map<string, unknown>} tecoder
 */

/**
 * @typedef {object} BuilderLine
 * @property {string} title
 * @property {string[]} focus
 */

// 이것은 마스터
/**
 * Stores titled lines and their associated focus values.
 */
export default class Builder {

    // 이것은 생성자
    constructor() {
        /** @type {() => string} */
        this.title_default = () => 'null';
        /** @type {() => string[]} */
        this.focus_default = () => [];
        /** @type {BuilderFile} */
        const file = { title: [], lecoder: new Map(), tecoder: new Map() };
        /** @type {BuilderLine} */
        const line = {
            title: this.title_default(),
            focus: this.focus_default()
        };
        this.file = file;
        this.line = line;
        /** @type {[string, string[]] | null} */
        this.back = null;
        return this;
    }

    /**
     * Set the title for the current line.
     * @param {string} name
     */
    set title(name) {
        this.line.title = name;
        this.line.focus = this.focus_default();
    }

    /**
     * Add a focus value to the current line.
     * @param {string} value
     */
    set push(value) {
        this.line.focus.push(value);
    }

    /** @returns {string} */
    get load() {
        this.back = [this.line.title, this.line.focus];
        this.file.title.push(this.line.title);
        this.file.lecoder.set(...this.back);
        return this.line.title;
    }

    /** @returns {[string, string[]] | null} */
    get seek() {
        return this.back;
    }

    /** @returns {[string, string[]][]} */
    get list() {
        return [...this.file.lecoder];
    }

    /** @returns {number} */
    get length() {
        return this.file.title.length;
    }

    /** @returns {void} */
    get start() {
        return system_prosses(this);
    }

}

/**
 * @param {Builder} builder
 */
function system_prosses(builder) {
    const field = { title: builder.file.title, read: builder.file.lecoder, write: builder.file.tecoder };
    field.title.forEach(title => {
        field.read.get(title)?.forEach(code => {
            //let str = code;
            //let sap = str.split('\n').filter(value => value.search('-') || value.search('#'));
            // 여기서 시작하거라
            //str = code.replace(/[ ]+/g, ' ').replace(/[\n]+/g, '\n');
        });
    });
}
