import {createElement} from "../../../Todo-list-hw_3/src/framework/render.js";


function createTaskBoardComponentTemplate() {
    return (
        `<div class="task-groups"></div>`
    );
}


export default class TaskBoardComponent {
    getTemplate() {
        return createTaskBoardComponentTemplate();
    }


    getElement() {
        if (!this.element) {
            this.element = createElement(this.getTemplate());
        }


        return this.element;
    }


    removeElement() {
        this.element = null;
    }
}
