import { Box3, Matrix4 } from "three";

// Some authored parts are Object3Ds whose geometry is rendered by a shared batch.
export function measureIslandObject(object, bounds, relativeTo = null) {
  const partBounds = new Box3();
  const matrix = new Matrix4();
  const inverse = new Matrix4();
  object.updateWorldMatrix(true, true);
  if (relativeTo) inverse.copy(relativeTo.matrixWorld).invert();
  bounds.makeEmpty();
  object.traverse(node => {
    const geometry = node.userData.xrInstance?.mesh.geometry ?? node.geometry;
    if (!geometry || node.isInstancedMesh) return;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    if (!geometry.boundingBox || geometry.boundingBox.isEmpty()) return;
    matrix.multiplyMatrices(inverse, node.matrixWorld);
    bounds.union(partBounds.copy(geometry.boundingBox).applyMatrix4(matrix));
  });
  return bounds;
}
