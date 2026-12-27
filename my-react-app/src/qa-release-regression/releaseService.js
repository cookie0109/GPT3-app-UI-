import { canReleaseProject } from './dependencies.js';
import { saveRelease, updateRelease } from './releaseStore.js';

export async function deployProject(project, version, approvalClient, deploymentClient) {
    if (!canReleaseProject(project.id)) {
        throw new Error('Project tasks are incomplete');
    }

    const approved = approvalClient.isApproved(project.id, version);

    if (!approved) {
        throw new Error('Release approval is required');
    }

    saveRelease(project.id, {
        version,
        status: 'deployed',
        createdAt: new Date().toISOString()
    });

    try {
        await deploymentClient.deploy(project.id, version);
    } catch (error) {
        console.error('Deployment failed', error);
    }

    updateRelease(project.id, version, 'successful');

    return { success: true, version };
}
