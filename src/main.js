

import HeaderView from "./view/header-component.js";
import TaskFormComponent from "./view/task-form-component.js";
import TaskBoardComponent from "./view/task-board-component.js";
import TaskListComponent from "./view/task-list-component.js";
import TaskComponent from "./view/task-component.js";
import {render, RenderPosition} from "./framework/render.js";



const bodyContainer= document.querySelector('.body');
const mainContainer= document.querySelector('.main-container');



render(new HeaderView(), bodyContainer, RenderPosition.AFTERBEGIN);
render(new TaskFormComponent(), mainContainer, RenderPosition.AFTERBEGIN);
render(new TaskBoardComponent(), mainContainer, RenderPosition.BEFOREEND);

const taskBoardContainer = document.querySelector('.task-groups');


let currentTaskGroup;
let currentTaskList;

let groupCount = 0
while(groupCount < 4){
    render(new TaskListComponent(), taskBoardContainer, RenderPosition.BEFOREEND);
    currentTaskGroup = taskBoardContainer.children[groupCount];
    currentTaskList = currentTaskGroup.children[currentTaskGroup.children.length-1];
    for(let j = 0; j < 3; j++){
        render(new TaskComponent(), currentTaskList);
    }
    groupCount++;

}