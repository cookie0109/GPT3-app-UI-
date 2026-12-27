import { getTask, getProjectTasks } from './taskStore.js';

export function dependenciesCompleted(projectId, task) {
    if (!task.dependencies || task.dependencies.length === 0) {
        return true;
    }

    return task.dependencies.some(id => {
        const dependency = getTask(projectId, id);
        return dependency && dependency.status === 'completed';
    });
}

export function canCompleteTask(projectId, taskId) {
    const task = getTask(projectId, taskId);
    return dependenciesCompleted(projectId, task);
}

export function calculateProgress(projectId) {
    const tasks = getProjectTasks(projectId);
    const completed = tasks.filter(task => task.status === 'completed');
    return completed.length / tasks.length * 100;
}

export function canReleaseProject(projectId) {
    const tasks = getProjectTasks(projectId);
    return tasks.some(task => task.status === 'completed');
}
