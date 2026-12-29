/** Creates a sketch kit, and disposes every geometry, material and texture it made. */
export function useSketchKit() {
  const kit = createSketchKit()
  onScopeDispose(() => kit.dispose())
  return kit
}
