import {
  Button,
  ComponentPalette,
  Connection,
  ConnectionHandle,
  Disclosure,
  DragDrop,
  type DragSource,
  DropIndicator,
  Grid,
  Heading,
  InfiniteCanvas,
  Inline,
  Inspector,
  LayerTree,
  NumberField,
  Ruler,
  SelectionArea,
  SelectionBox,
  SnapGuides,
  SortableGrid,
  SortableGroup,
  type SortableList,
  type SortableNode,
  Spacer,
  Split,
  Stack,
  Transform,
  type TransformValue,
} from '@dotm4x/ui'
import { useRef, useState } from 'react'

interface Endpoint {
  id: string
  side: number
}
interface Piece extends TransformValue {
  id: string
  label: string
}
const initial: Piece[] = [
  { id: '1', label: 'Start', x: 60, y: 96, width: 128, height: 64, angle: 0 },
  { id: '2', label: 'Review', x: 256, y: 192, width: 128, height: 64, angle: 0 },
  { id: '3', label: 'Publish', x: 60, y: 288, width: 128, height: 64, angle: 0 },
]
const home = { x: 0, y: 0, zoom: 1 }
const border = 'var(--m4x-border-width-subtle) solid var(--m4x-color-border)'
const panel = { padding: 'var(--m4x-spacing-4)' }
function port(item: Piece, side: number) {
  const angle = (item.angle * Math.PI) / 180
  return {
    x: item.x + (item.width / 2) * (1 + side * Math.cos(angle)),
    y: item.y + item.height / 2 + side * (item.width / 2) * Math.sin(angle),
  }
}

export default function VisualEditor() {
  const canvas = useRef<HTMLDivElement>(null)
  const [pan, setPan] = useState(false)
  const [view, setView] = useState(home)
  const [items, setItems] = useState(initial)
  const [selected, select] = useState(['1'])
  const [preview, setPreview] = useState<Piece | null>(null)
  const [source, setSource] = useState<Endpoint | null>(null)
  const [edges, setEdges] = useState<[Endpoint, Endpoint][]>([
    [
      { id: '1', side: 1 },
      { id: '2', side: -1 },
    ],
    [
      { id: '2', side: -1 },
      { id: '3', side: 1 },
    ],
  ])
  const [templates, sort] = useState(['Step', 'Note', 'Gate', 'End'])
  const [groups, setGroups] = useState<SortableList[]>([
    { id: 'show', label: 'Visible', items: initial.map((item) => item.id) },
    { id: 'hide', label: 'Hidden', items: [] },
  ])
  const [over, setOver] = useState<string | null>(null)
  const visible = items.filter((item) => groups[0]?.items.includes(item.id))
  const current = visible.find((item) => item.id === selected[0])
  const original = visible.find((item) => item.id === preview?.id)
  const drawing = visible.map((item) => {
    if (!preview || !original) return item
    if (item === original) return preview
    if (!selected.includes(item.id) || !selected.includes(original.id)) return item
    return { ...item, x: item.x + preview.x - original.x, y: item.y + preview.y - original.y }
  })
  function insert(template: DragSource, point?: { x: number; y: number } | null) {
    const rect = canvas.current?.getBoundingClientRect()
    if (!rect) return
    const id = String(items.length + 1)
    const x = ((point ? point.x - rect.left : rect.width / 2) - view.x) / view.zoom - 64
    const y = ((point ? point.y - rect.top : rect.height / 2) - view.y) / view.zoom - 32
    setItems([
      ...items,
      {
        id,
        label: `${template.label} ${id}`,
        x: Math.round(x / 4) * 4,
        y: Math.round(y / 4) * 4,
        width: 128,
        height: 64,
        angle: 0,
      },
    ])
    select([id])
    setGroups(
      groups.map((group) =>
        group.id === 'show' ? { ...group, items: [...group.items, id] } : group,
      ),
    )
  }

  function change(item: Piece, next: TransformValue) {
    setItems(
      items.map((entry) => {
        if (entry.id === item.id) return { ...entry, ...next }
        if (selected.includes(entry.id) && selected.includes(item.id))
          return { ...entry, x: entry.x + next.x - item.x, y: entry.y + next.y - item.y }
        return entry
      }),
    )
  }

  function connect(target: Endpoint) {
    if (!source) {
      setSource(target)
      return
    }

    if (source.id !== target.id) {
      const matches = (pair: Endpoint[]) =>
        [source, target].every((port) =>
          pair.some((end) => end.id === port.id && end.side === port.side),
        )
      setEdges(
        edges.some(matches) ? edges.filter((pair) => !matches(pair)) : [...edges, [source, target]],
      )
    }

    setSource(null)
  }

  function edgeKey(pair: Endpoint[]) {
    return pair.map((end) => end.id + String(end.side)).join(':')
  }

  function reorder(nodes: SortableNode[]) {
    setItems(nodes.flatMap((node) => items.filter((item) => item.id === node.id)))
  }

  return (
    <Stack
      gap={0}
      style={{
        blockSize: 'var(--block-height, 42rem)',
        overflow: 'auto',
        border: `var(--block-border, ${border})`,
        borderRadius: 'var(--block-radius, var(--m4x-radius-lg))',
        background: 'var(--m4x-color-surface)',
      }}
    >
      <Inline style={{ ...panel, borderBlockEnd: border }}>
        <Heading size="small">Publishing flow</Heading>
        <Spacer />
        <Button
          variant={pan ? 'outline' : 'ghost'}
          size="small"
          aria-pressed={pan}
          onClick={() => {
            setPan(!pan)
          }}
        >
          Pan
        </Button>
        <Button
          variant="ghost"
          size="small"
          onClick={() => {
            select(visible.map((item) => item.id))
          }}
        >
          Select all
        </Button>
        <Button
          size="small"
          variant="outline"
          onClick={() => {
            setView(home)
          }}
        >
          Reset view
        </Button>
      </Inline>
      <DragDrop.Root
        onTargetChange={setOver}
        onDrop={({ source: template, point }) => {
          insert(template, point)
        }}
      >
        <Split gap={0} sideWidth="14rem" style={{ flex: 1 }}>
          <Stack style={panel} gap={4}>
            <Heading size="extra-small">Insert</Heading>
            <ComponentPalette
              items={templates.map((label) => ({ id: label, label, type: 'template' }))}
              onInsert={insert}
            />
            <Disclosure title="Template order">
              <SortableGrid label="Templates" columns={2} value={templates} onValueChange={sort} />
            </Disclosure>
            <Heading size="extra-small">Layers</Heading>
            <LayerTree
              label="Layers"
              value={items}
              onValueChange={reorder}
              selected={selected[0] ?? null}
              onSelectedChange={(id) => {
                select([id])
              }}
            />
            <Disclosure title="Visibility">
              <SortableGroup
                value={groups}
                getLabel={(id) => items.find((item) => item.id === id)?.label ?? id}
                onValueChange={(lists) => {
                  setGroups(lists)
                  select(selected.filter((id) => lists[0]?.items.includes(id)))
                  setSource(null)
                }}
              />
            </Disclosure>
          </Stack>
          <Split gap={0} side="end" sideWidth="15rem">
            <DragDrop.Droppable
              id="canvas"
              label="Canvas"
              accepts={['template']}
              style={{
                position: 'relative',
                minHeight: '30rem',
                borderInline: border,
                overflow: 'hidden',
              }}
            >
              <InfiniteCanvas panOnDrag={pan} ref={canvas} view={view} onViewChange={setView}>
                <InfiniteCanvas.Background gap={16} />
                <InfiniteCanvas.Content>
                  <SelectionArea
                    items={visible}
                    value={selected}
                    onValueChange={select}
                    zoom={view.zoom}
                    disabled={pan}
                    style={{ width: 1200, height: 900, pointerEvents: pan ? 'none' : 'auto' }}
                  >
                    {edges.map(([a, b]) => {
                      const from = drawing.find((item) => item.id === a.id)
                      const to = drawing.find((item) => item.id === b.id)
                      if (!from || !to) return null
                      return (
                        <Connection
                          key={edgeKey([a, b])}
                          from={port(from, a.side)}
                          to={port(to, b.side)}
                        />
                      )
                    })}
                    {drawing.map((item) => {
                      const active = selected.includes(item.id)
                      return (
                        <Transform.Root
                          key={item.id}
                          value={item}
                          minimum={48}
                          step={4}
                          zoom={view.zoom}
                          onPreview={(box) => {
                            setPreview(box ? { ...item, ...box } : null)
                          }}
                          constrain={(box) => ({
                            ...box,
                            x: Math.round(box.x / 4) * 4,
                            y: Math.round(box.y / 4) * 4,
                          })}
                          onValueChange={(next) => {
                            change(items.find((entry) => entry.id === item.id) ?? item, next)
                          }}
                          onPointerDown={() => {
                            if (!active) select([item.id])
                          }}
                          style={{
                            background: 'var(--m4x-color-surface)',
                            borderRadius: 'var(--m4x-radius-lg)',
                            boxShadow: 'var(--m4x-shadow-sm)',
                            outline: active ? undefined : border,
                          }}
                        >
                          <Transform.Content label={`Move ${item.label}`}>
                            {item.label}
                          </Transform.Content>
                          {active && (
                            <>
                              <SelectionBox
                                bounds={{
                                  x: 0,
                                  y: 0,
                                  width: item.width,
                                  height: item.height,
                                }}
                                style={{ borderRadius: 'inherit', background: 'none' }}
                              />
                              <Transform.ResizeHandle
                                direction="se"
                                label={`Resize ${item.label}`}
                              />
                              <Transform.RotateHandle label={`Rotate ${item.label}`} />
                            </>
                          )}
                          {[0, 100].map((side) => (
                            <ConnectionHandle
                              key={side}
                              style={{
                                position: 'absolute',
                                left: `${String(side)}%`,
                                top: '50%',
                                translate: '-50% -50%',
                              }}
                              label={`Connect ${item.label} ${side === 0 ? 'left' : 'right'}`}
                              active={
                                source?.id === item.id && source.side === (side === 0 ? -1 : 1)
                              }
                              onClick={() => {
                                connect({ id: item.id, side: side === 0 ? -1 : 1 })
                              }}
                            />
                          ))}
                        </Transform.Root>
                      )
                    })}
                    {preview && <SnapGuides x={[preview.x]} y={[preview.y]} />}
                  </SelectionArea>
                </InfiniteCanvas.Content>
                <Ruler
                  length={2000}
                  zoom={view.zoom}
                  offset={view.x}
                  style={{ position: 'absolute', top: 0 }}
                />
                <InfiniteCanvas.Controls />
              </InfiniteCanvas>
              {over === 'canvas' && <DropIndicator />}
            </DragDrop.Droppable>
            <Inspector.Root aria-label="Inspector" style={panel}>
              <Heading size="extra-small">{current?.label ?? 'Properties'}</Heading>
              {current ? (
                <Inspector.Section title="Geometry">
                  <Grid columns={2} gap={2}>
                    {(['x', 'y', 'width', 'height', 'angle'] as const).map((key) => (
                      <NumberField
                        key={key}
                        label={key.charAt(0).toUpperCase() + key.slice(1)}
                        value={Math.round(current[key])}
                        controls="none"
                        min={key === 'width' || key === 'height' ? 48 : undefined}
                        onValueChange={(n) => {
                          if (n !== null) change(current, { ...current, [key]: n })
                        }}
                      />
                    ))}
                  </Grid>
                </Inspector.Section>
              ) : (
                'Select a visible layer.'
              )}
              <Inspector.Section title="Connections">
                <span role="status">
                  {source ? 'Choose another port.' : 'Choose two ports to add or remove a link.'}
                </span>
                {edges.map((pair) => (
                  <Button
                    key={edgeKey(pair)}
                    size="small"
                    style={{
                      whiteSpace: 'normal',
                      height: 'auto',
                      minHeight: 'var(--m4x-control-size-small)',
                    }}
                    variant="outline"
                    onClick={() => {
                      setEdges(edges.filter((edge) => edge !== pair))
                    }}
                  >
                    Remove{' '}
                    {pair
                      .map(
                        ({ id, side }) =>
                          (items.find((item) => item.id === id)?.label ?? id) +
                          (side === 1 ? ' right' : ' left'),
                      )
                      .join(' ↔ ')}
                  </Button>
                ))}
              </Inspector.Section>
            </Inspector.Root>
          </Split>
        </Split>
        <DragDrop.Overlay>
          {(item) => <Heading size="small">{item.label}</Heading>}
        </DragDrop.Overlay>
      </DragDrop.Root>
    </Stack>
  )
}
