import { AbstractComponent } from "../framework/view/abstract-component.js";

function createLoadComponentTemplate() {
    return (
        `<div id="loading" class="loader loader-3">
           <div class="progress-bar">
    <div class="progress"></div>
  </div>
</div>`
    );
}


export default class LoadingComponent extends AbstractComponent{
    get template() {
        return createLoadComponentTemplate();
    }
}