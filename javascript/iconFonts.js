class IconFonts extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: 'open'});
        this.shadowRoot.appendChild(template.content.cloneNode(true));
        // this.innerHTML = `John Doe`;
        this.innerHTML = ``
    }
}
// alert("Hello");
window.customElements.define('icon-tag', IconFonts);

