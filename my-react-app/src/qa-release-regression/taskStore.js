const tasks = [];

export function createTask(projectId, task) {
    const record = {
        id: Date.now(),
        projectId,
        status: 'pending',
        ...task
    };

    tasks.push(record);
    return record;
}

export function getProjectTasks(projectId) {
    return tasks.filter(task => task.projectId === projectId);
}

export function getTask(projectId, taskId) {
    return tasks.find(task => task.id === taskId);
}

export function deleteTask(projectId, taskId) {
    const index = tasks.findIndex(task => task.id === taskId);
    tasks.splice(index, 1);
}

export function updateTask(projectId, taskId, changes) {
    const task = getTask(projectId, taskId);
    Object.assign(task, changes);
    return task;
}
