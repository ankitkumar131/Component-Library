# Badge Component

A flexible badge component that can be used both as a standalone element and as a directive attached to other elements.

## Usage

### Standalone Badge

```html
<ui-badge value="9" color="danger"></ui-badge>
```

### Directive on Button

```html
<button uiBadge value="5" color="success" variant="soft">Messages</button>
```

### Directive on Icon

```html
<i uiBadge icon="notifications" value="12" overlap="true"></i>
```

## Properties

| Property  | Type                                | Default     | Description                                  |
|-----------|-------------------------------------|-------------|----------------------------------------------|
| value     | string \| number                    | ''          | The value to display in the badge            |
| color     | 'primary' \| 'secondary' \| 'danger' \| 'success' \| 'warning' | 'primary'   | Color scheme of the badge                    |
| variant   | 'solid' \| 'soft' \| 'outline'      | 'solid'     | Visual variant of the badge                  |
| size      | 'sm' \| 'md' \| 'lg'                | 'md'        | Size of the badge                            |
| hidden    | boolean                             | false       | Whether to hide the badge                    |
| icon      | string \| null                      | null        | Icon to display instead of value             |
| overlap   | boolean                             | false       | Whether badge should overlap host element    |
| position  | 'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' | 'top-right' | Position of the badge when overlapping |

## Examples

```html
<!-- Basic badge -->
<ui-badge value="5"></ui-badge>

<!-- Colored badge -->
<ui-badge value="9" color="danger"></ui-badge>

<!-- Soft variant -->
<ui-badge value="3" color="success" variant="soft"></ui-badge>

<!-- Outline variant -->
<ui-badge value="7" color="warning" variant="outline"></ui-badge>

<!-- Large size -->
<ui-badge value="12" size="lg"></ui-badge>

<!-- Icon badge -->
<ui-badge icon="notifications" value="4"></ui-badge>

<!-- Hidden badge -->
<ui-badge value="5" hidden="true"></ui-badge>

<!-- Overlapping badge on button -->
<button uiBadge value="8" color="danger">Inbox</button>

<!-- Overlapping badge on icon -->
<i class="ui-icon-bell" uiBadge value="3" overlap="true"></i>
```