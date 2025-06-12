let comments = [];
export const commentStore = {
  getByDiagram: (did) => comments.filter(c => c.diagramId === did),
  addComment: (c) => comments.push(c),
  updateComment: (cid, data) => {
    comments = comments.map(c => c.id === cid ? { ...c, ...data } : c);
  },
  exportComments: () => JSON.stringify(comments, null, 2),
};
