
var canFinish = function(numCourses, prerequisites) {
    let adj = Array.from({ length: numCourses }, () => []);
    let indegree = new Array(numCourses).fill(0);

    // Build the graph
    for (let [course, prerequisite] of prerequisites) {
        adj[prerequisite].push(course);
        indegree[course]++;
    }

    // Add courses with no prerequisites
    let queue = [];

    for (let i = 0; i < numCourses; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }

    let completed = 0;
    let front = 0;

    // BFS traversal
    while (front < queue.length) {
        let course = queue[front++];
        completed++;

        for (let next of adj[course]) {
            indegree[next]--;

            if (indegree[next] === 0) {
                queue.push(next);
            }
        }
    }

    // Check whether all courses can be completed
    return completed === numCourses;
};
