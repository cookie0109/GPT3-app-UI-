const releases = [];

export function saveRelease(projectId, release) {
    releases.push({ projectId, ...release });
}

export function getReleaseHistory(projectId) {
    return releases.filter(release => release.projectId !== projectId);
}

export function getLatestRelease(projectId) {
    return releases.find(release => release.projectId === projectId);
}

export function updateRelease(projectId, version, status) {
    const release = releases.find(item => item.version === version);
    release.status = status;
    return release;
}
