import type { Ignition } from './ComponentDoc'
import { Mobile, ifMobile, mobileItems } from './scope'

/**
 * Ignition Perspective implementation notes, one entry per component.
 * Kept in a single module so a change to the token names or the style-class
 * layout is a single-file edit rather than a sweep across 36 pages.
 *
 * Shared foundation (theme file, resource layout, severity binding, alarm
 * query) lives on /styles/ignition.
 */

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-xs">{children}</code>
)

export const ignitionSpecs: Record<string, Ignition> = {
  // ── Actions & input ──────────────────────────────────────────────────────
  button: {
    maps: (
      <>
        <C>ia.input.button</C> with a <C>njord/btn/*</C> style class.
        <Mobile> The mobile variants are the same component with <C>njord/btn/m-*</C>.</Mobile>
      </>
    ),
    styles: {
      path: 'style-classes/njord/btn/secondary/style.json',
      json: `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-sans)",
      "fontSize": "var(--njord-text-body)", "fontWeight": 600,
      "color": "var(--njord-fg)",
      "backgroundColor": "var(--njord-surface)",
      "borderStyle": "solid", "borderWidth": "1px",
      "borderColor": "var(--njord-slate-300)",
      "borderRadius": "var(--njord-r-md)",
      "padding": "var(--njord-sp-8) var(--njord-sp-14)",
      "boxShadow": "var(--njord-shadow-sm)",
      "cursor": "pointer"
    }
  },
  "variants": [
    { "pseudo": "hover", "style": { "backgroundColor": "var(--njord-slate-50)" } },
    { "pseudo": "disabled", "style": { "opacity": 0.45, "cursor": "not-allowed", "boxShadow": "none" } }
  ]
}`,
    },
    view: {
      path: 'style-classes/njord/btn/m-primary/style.json: mobile',
      json: `{
  "base": {
    "style": {
      "height": "50px", "flexGrow": 1,
      "borderRadius": "14px",
      "fontSize": "var(--njord-text-body)", "fontWeight": 700,
      "color": "var(--njord-white)",
      "backgroundColor": "var(--njord-primary)",
      "borderStyle": "none"
    }
  },
  "variants": [
    { "pseudo": "disabled",
      "style": {
        "backgroundColor": "var(--njord-slate-100)",
        "color": "var(--njord-slate-400)",
        "borderStyle": "solid", "borderWidth": "1px",
        "borderColor": "var(--njord-slate-200)"
      } }
  ]
}`,
    },
    notes: [
      <>
        The main button is <C>--njord-ink</C>, not cyan. A danger button is{' '}
        <C>--njord-critical-solid</C>, because white text is hard to read on <C>--njord-critical</C>.
      </>,
      <>
        A component with <C>enabled</C> set to false may leave the Tab order and hide its tooltip. When a user lacks a
        permission, keep the button enabled, give it a faded style class and a tooltip with the reason, and let the
        script stop the action. Test this in your version.
      </>,
      <>
        Check the permission in the script too. A faded button is not protection.
      </>,
    ],
  },

  input: {
    maps: (
      <>
        <C>ia.input.text-field</C> and <C>ia.input.text-area</C>, wrapped in an{' '}
        <C>ia.container.flex</C> when an icon sits inside the field.
      </>
    ),
    styles: {
      path: 'style-classes/njord/field/style.json',
      json: `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-sans)",
      "fontSize": "var(--njord-text-body)",
      "color": "var(--njord-fg)",
      "backgroundColor": "var(--njord-surface)",
      "borderStyle": "solid", "borderWidth": "1px",
      "borderColor": "var(--njord-input-border)",
      "borderRadius": "var(--njord-r-md)",
      "padding": "var(--njord-sp-8) var(--njord-sp-12)"
    }
  },
  "variants": [
    { "pseudo": "focus",
      "style": {
        "borderColor": "var(--njord-focus-ring)",
        "boxShadow": "0 0 0 1px var(--njord-focus-ring)",
        "outline": "none"
      } }
  ]
}`,
    },
    view: {
      path: 'style-classes/njord/field/m-field/style.json: mobile',
      json: `{
  "base": {
    "style": {
      "height": "48px",
      "fontSize": "var(--njord-text-card-title)",
      "borderRadius": "12px",
      "borderColor": "var(--njord-slate-200)",
      "padding": "0 var(--njord-sp-14)"
    }
  }
}`,
    },
    notes: [
      ...mobileItems(<>
        Mobile fields are 15px for a reason: below 16px iOS zooms the viewport on
        focus, and a Perspective mobile session inherits that behaviour.
      </>),
      <>
        Put <C>props.style.classes</C> on the field itself, not a wrapper;
        Perspective applies the focus variant to the input element.
      </>,
      <>
        A style class cannot style the placeholder. Set its colour in the project
        stylesheet: <C>--njord-placeholder</C>, <C>opacity: 1</C>.
      </>,
      <>
        For a missing value, add a style class with a <C>--njord-critical</C>{' '}border and show a label
        &ldquo;Required&rdquo; under the field. Bind both to &ldquo;the main button was clicked and the field is
        empty&rdquo;.
      </>,
    ],
  },

  select: {
    maps: (
      <>
        <C>ia.input.dropdown</C> for short lists; an{' '}
        <C>ia.display.flex-repeater</C> for the stacked list{ifMobile(' and the mobile option sheet', '')}.
      </>
    ),
    styles: {
      path: 'style-classes/njord/select/base/style.json',
      json: `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-sans)",
      "fontSize": "var(--njord-text-body)",
      "color": "var(--njord-fg)",
      "backgroundColor": "var(--njord-surface)",
      "borderStyle": "solid", "borderWidth": "1px",
      "borderColor": "var(--njord-input-border)",
      "borderRadius": "var(--njord-r-md)",
      "padding": "var(--njord-sp-6) var(--njord-sp-8) var(--njord-sp-6) var(--njord-sp-12)"
    }
  },
  "variants": [
    { "pseudo": "hover", "style": { "borderColor": "var(--njord-slate-400)" } }
  ]
}`,
    },
    view: {
      path: 'style-classes/njord/select/option-selected/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-primary-bg)",
      "borderColor": "var(--njord-primary-text)",
      "borderStyle": "solid", "borderWidth": "2px",
      "borderRadius": "var(--njord-r-md)",
      "fontWeight": 600,
      "minHeight": "48px",
      "padding": "var(--njord-sp-10) var(--njord-sp-12)"
    }
  }
}`,
    },
    notes: [
      <>
        When options are longer than a few words, build the option list with a flex-repeater, so everything
        can be read at once.
      </>,
      <>
        The dropdown popup is rendered by the browser, so the theme must set{' '}
        <C>color-scheme</C> or the list has light text on white in the dark theme.
      </>,
    ],
  },

  checkbox: {
    maps: (
      <>
        <C>ia.input.checkbox</C> and <C>ia.input.radio-group</C>. The table
        selection column is a boolean column on <C>ia.display.table</C> with{' '}
        <C>boolean: checkbox</C>.
      </>
    ),
    styles: {
      path: 'style-classes/njord/checkbox/style.json',
      json: `{
  "base": {
    "style": {
      "width": "16px", "height": "16px",
      "borderStyle": "solid", "borderWidth": "1.5px",
      "borderColor": "var(--njord-input-border)",
      "borderRadius": "4px",
      "backgroundColor": "var(--njord-surface)",
      "cursor": "pointer"
    }
  },
  "variants": [
    { "pseudo": "hover", "style": { "borderColor": "var(--njord-primary-text)" } }
  ]
}`,
    },
    view: {
      path: 'Table header checkbox · the ticked and mixed colours are icon props',
      json: `{
  "type": "ia.input.checkbox",
  "props": {
    "text": "",
    "triState": true,
    "selected": null,
    "checkedIcon":       { "path": "material/check_box", "color": { "enabled": "var(--njord-primary-text)" } },
    "indeterminateIcon": { "path": "material/indeterminate_check_box", "color": { "enabled": "var(--njord-primary-text)" } },
    "uncheckedIcon":     { "path": "material/check_box_outline_blank", "color": { "enabled": "var(--njord-input-border)" } }
  }
}`,
    },
    notes: [
      <>
        For a header checkbox over a partial selection, set <C>props.triState</C> to
        true and <C>props.selected</C> to null. That shows the mixed state instead of
        a full check.
      </>,
      <>
        <Mobile>Mobile scales the box to 22px but the row stays the target. </Mobile>Put the click handler on the containing flex, not the checkbox.
      </>,
    ],
  },

  'toggle-switch': {
    maps: (
      <>
        <C>ia.input.toggle-switch</C>, with its own <C>label</C>. The info tip is an{' '}
        <C>ia.input.button</C> with an icon and a tooltip.
      </>
    ),
    view: {
      path: 'Colours are component props, not a style class',
      json: `{
  "type": "ia.input.toggle-switch",
  "props": {
    "selected": false,
    "label": { "text": "Compare with previous", "position": "right" },
    "color": {
      "selected":   "var(--njord-primary-text)",
      "unselected": "var(--njord-slate-500)"
    }
  }
}`,
    },
    notes: [
      <>
        Bind <C>props.selected</C> to the setting itself, because the switch works at once. If there is a Save button, use
        a checkbox.
      </>,
      <>
        The built-in switch has colour settings but no outline for the off state. Grey <C>--njord-slate-500</C> is close
        enough. If you want the exact look, change it in the project stylesheet.
      </>,
      <>
        A plain icon cannot be reached with Tab, so its tooltip is only for mouse users. That is why the info tip is a
        button.
      </>,
    ],
  },

  stepper: {
    maps: (
      <>
        <C>ia.input.numeric-entry-field</C> between two <C>ia.input.button</C>{' '}
        components inside an <C>ia.container.flex</C>.
      </>
    ),
    styles: {
      path: 'style-classes/njord/stepper/value/style.json',
      json: `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-mono)",
      "fontVariantNumeric": "tabular-nums",
      "fontSize": "var(--njord-text-metric)", "fontWeight": 700,
      "letterSpacing": "-0.5px",
      "color": "var(--njord-fg)",
      "textAlign": "center",
      "borderStyle": "none",
      "backgroundColor": "transparent"
    }
  }
}`,
    },
    script: {
      label: "Change script: gate the commit on the tag's engineering range",
      code: `lo = system.tag.readBlocking([tagPath + ".EngLow"])[0].value
hi = system.tag.readBlocking([tagPath + ".EngHigh"])[0].value

ok = lo <= currentValue.value <= hi
self.getSibling("SaveButton").props.enabled = ok
self.getSibling("Reason").props.text = (
    "" if ok else "Outside the %.1f - %.1f range for this tag." % (lo, hi)
)`,
    },
    notes: [
      <>
        Read the range from the tag&rsquo;s own EngLow / EngHigh rather than
        hard-coding it in the view; the stepper then stays correct when the tag
        is re-ranged.
      </>,
      <>
        Also bind <C>props.inputBounds.minimum</C> and <C>maximum</C> to the same
        range. The field then marks a value outside it.
      </>,
      <>
        Disable the commit and explain why in words.
      </>,
    ],
  },

  // ── Containers ───────────────────────────────────────────────────────────
  card: {
    maps: (
      <>
        <C>ia.container.flex</C> in column mode. Header and body are child flex
        containers, not separate views.
      </>
    ),
    styles: {
      path: 'style-classes/njord/card/base/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-surface)",
      "borderStyle": "solid", "borderWidth": "1px",
      "borderColor": "var(--njord-slate-200)",
      "borderRadius": "var(--njord-r-lg)",
      "boxShadow": "var(--njord-shadow)"
    }
  }
}`,
    },
    view: {
      path: 'style-classes/njord/card/head/style.json',
      json: `{
  "base": {
    "style": {
      "padding": "var(--njord-sp-16) var(--njord-sp-20)",
      "borderBottomStyle": "solid", "borderBottomWidth": "1px",
      "borderBottomColor": "var(--njord-slate-200)",
      "fontSize": "var(--njord-text-card-title)", "fontWeight": 700,
      "color": "var(--njord-fg)"
    }
  }
}`,
    },
    notes: [
      <>
        When the card holds a full-bleed child (a table, filter bar or bulk bar)
        give the card no padding and let the child own the edges. Doing both
        double-pads it.
      </>,
      <>
        Do not hard-code the shadow. The legacy skin sets it to <C>none</C> and
        leans on a heavier border instead.
      </>,
    ],
  },

  'kpi-card': {
    maps: (
      <>
        <C>ia.container.flex</C> (column) holding three <C>ia.display.label</C>{' '}
        components: eyebrow, metric, delta.
      </>
    ),
    styles: {
      path: 'style-classes/njord/kpi/metric/style.json',
      json: `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-mono)",
      "fontVariantNumeric": "tabular-nums",
      "fontSize": "var(--njord-text-metric)",
      "lineHeight": "32px",
      "letterSpacing": "-0.5px",
      "color": "var(--njord-fg)"
    }
  }
}`,
    },
    view: {
      path: 'The row · reflows by column, never by squeeze',
      json: `{
  "type": "ia.container.flex",
  "props": { "direction": "row", "wrap": "wrap", "style": { "gap": "var(--njord-sp-16)" } },
  "children": [
    { "type": "ia.display.view",
      "props": { "path": "Njord/Components/KpiCard" },
      "position": { "grow": 1, "shrink": 1, "basis": "208px" } }
  ]
}`,
    },
    notes: [
      <>
        Set basis to 208px with grow and shrink on; that is what makes the row
        drop from four columns to two instead of squeezing four cramped cards.
      </>,
      <>
        <C>tabular-nums</C> is not optional. A polling KPI with proportional digits
        visibly jitters.
      </>,
    ],
  },

  'empty-state': {
    maps: (
      <>
        <C>ia.container.flex</C> bound to the row count, sharing the container
        with the list it replaces.
      </>
    ),
    styles: {
      path: 'style-classes/njord/empty/style.json',
      json: `{
  "base": {
    "style": {
      "padding": "var(--njord-sp-32) var(--njord-sp-20)",
      "textAlign": "center",
      "fontSize": "var(--njord-text-body)",
      "color": "var(--njord-slate-400)"
    }
  }
}`,
    },
    script: {
      label: 'Expression binding → props.text · say WHICH kind of empty',
      code: `// "no results" and "nothing is wrong" are opposite meanings
// and must never share wording.
if({../rowCount} > 0, "",
  if({../filterCount} > 0,
     "No alarms match these filters.",
     "No active alarms."))`,
    },
    notes: [
      <>
        Never render a blank area. An empty table keeps its header; a blank region
        is indistinguishable from a failed query.
      </>,
      <>
        All-clear uses the success well, nothing-yet uses the neutral slate well.
      </>,
    ],
  },

  // ── Status & markers ─────────────────────────────────────────────────────
  badge: {
    maps: (
      <>
        <C>ia.display.label</C> with a <C>njord/badge/*</C> class, bound through
        the shared severity expression.
      </>
    ),
    styles: {
      path: 'style-classes/njord/badge/critical/style.json',
      json: `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-sans)",
      "fontSize": "var(--njord-text-badge)", "fontWeight": 700,
      "letterSpacing": "0.5px",
      "textTransform": "uppercase",
      "whiteSpace": "nowrap",
      "padding": "var(--njord-sp-4) var(--njord-sp-8)",
      "borderRadius": "var(--njord-r-sm)",
      "color": "var(--njord-white)",
      "backgroundColor": "var(--njord-critical-solid)"
    }
  }
}`,
    },
    script: {
      label: 'Expression binding → props.style.classes',
      code: `case(
  {../alarm.level},
  "critical", "njord/badge/critical",
  "high",     "njord/badge/high",
  "medium",   "njord/badge/medium",
  "low",      "njord/badge/low",
              "njord/badge/diagnostic"
)`,
    },
    notes: [
      <>
        Only critical takes a solid fill, and it uses{' '}
        <C>--njord-critical-solid</C>; the bare mark is 3.73:1 on white and
        cannot hold white text.
      </>,
      <>
        Medium uses its own royal blue. Never point it at <C>--njord-primary</C>:
        under ISA-101 alarm colour is reserved for alarm state.
      </>,
    ],
  },

  'status-dot': {
    maps: (
      <>
        A zero-text <C>ia.display.label</C> sized to 9px, or{' '}
        <C>ia.shapes.ellipse</C> inside a mimic.
      </>
    ),
    styles: {
      path: 'style-classes/njord/dot/style.json',
      json: `{
  "base": {
    "style": {
      "width": "9px", "height": "9px",
      "borderRadius": "50%",
      "flexShrink": 0,
      "boxShadow": "0 0 0 1px rgba(15,24,43,.16)"
    }
  }
}`,
    },
    script: {
      label: 'Expression binding → props.style.backgroundColor',
      code: `case(
  {../status},
  "critical", "var(--njord-sev-crit)",
  "high",     "var(--njord-sev-high)",
  "medium",   "var(--njord-sev-med)",
  "low",      "var(--njord-sev-low)",
  "ok",       "var(--njord-sev-ok)",
              "var(--njord-sev-diag)"
)`,
    },
    notes: [
      <>
        The 1px ring is not decoration. Without it a bright dot dissolves into a
        status tint of the same hue.
      </>,
      <>
        Never ship a dot without an adjacent label. In the dark skin the ring flips
        to white at 20%.
      </>,
    ],
  },

  tag: {
    maps: (
      <>
        <C>ia.display.label</C> with the <C>njord/tag</C> class; also the column
        style for tag and value columns on <C>ia.display.table</C>.
      </>
    ),
    styles: {
      path: 'style-classes/njord/tag/style.json',
      json: `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-mono)",
      "fontVariantNumeric": "tabular-nums",
      "fontSize": "var(--njord-text-tag)",
      "lineHeight": "16px",
      "letterSpacing": "0.3px",
      "color": "var(--njord-slate-600)"
    }
  }
}`,
    },
    notes: [
      <>
        Bind the text to the tag&rsquo;s display path, not a hand-typed string, so
        a re-pathed tag cannot leave a stale label behind.
      </>,
      <>Everything mono is tabular. A column of durations must align on the digit.</>,
    ],
  },

  'state-tag': {
    maps: (
      <>
        <C>ia.container.flex</C> (row) holding a glyph and a text{' '}
        <C>ia.display.label</C>, classed by <C>njord/state/*</C>.
      </>
    ),
    styles: {
      path: 'style-classes/njord/state/unack/style.json',
      json: `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-mono)",
      "fontSize": "var(--njord-text-badge)", "fontWeight": 700,
      "letterSpacing": "0.6px",
      "padding": "var(--njord-sp-2) var(--njord-sp-8) var(--njord-sp-2) var(--njord-sp-6)",
      "borderRadius": "var(--njord-r-sm)",
      "borderStyle": "solid", "borderWidth": "1px",
      "backgroundColor": "var(--njord-critical-bg)",
      "color": "var(--njord-critical-text)",
      "borderColor": "color-mix(in srgb, var(--njord-critical) 22%, transparent)"
    }
  }
}`,
    },
    script: {
      label: 'Expression: alarm state',
      code: `// Alarm events have isAcked() and isCleared(); active is "not cleared".
// The four lifecycle states come from the two together.
if({../alarm.active} && !{../alarm.acked}, "unack",
if({../alarm.active} &&  {../alarm.acked}, "ack",
if(!{../alarm.active} && !{../alarm.acked}, "rtn", "normal")))`,
    },
    notes: [
      <>
        Blocked and out of service are separate from this state. Show their tag beside it. In Ignition, a blocked alarm
        is a shelved or disabled alarm.
      </>,
      <>
        Always keep the letter, for people who cannot tell the colours apart.
      </>,
    ],
  },

  // ── Alarms ───────────────────────────────────────────────────────────────
  'alarm-row': {
    maps: (
      <>
        <C>ia.display.alarmstatustable</C> with row styles per state and priority,
        or an embedded view in <C>ia.display.flex-repeater</C> when the row needs
        custom actions.
      </>
    ),
    styles: {
      path: 'style-classes/njord/table/row-crit/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "color-mix(in srgb, var(--njord-critical) 7%, var(--njord-surface))",
      "boxShadow": "inset 3px 0 0 var(--njord-critical)"
    }
  }
}`,
    },
    view: {
      path: 'Alarm table · row style by priority',
      json: `{
  "type": "ia.display.alarmstatustable",
  "props": {
    "activeSortOrder": ["state", "priority", "activeTime"],
    "columns": {
      "active": {
        "priority":    { "enabled": true, "sort": "descending", "order": 0 },
        "state":       { "enabled": true, "sort": "descending", "order": 1 },
        "label":       { "enabled": true, "sort": "none",       "order": 2 },
        "displayPath": { "enabled": true, "sort": "none",       "order": 3 },
        "activeTime":  { "enabled": true, "sort": "descending", "order": 4 }
      }
    },
    "rowStyles": {
      "activeUnacked": {
        "base": { "backgroundColor": "var(--njord-surface)", "color": "var(--njord-fg)" },
        "priorities": {
          "critical": { "classes": "njord/table/row-crit" },
          "high":     { "classes": "njord/table/row-warn" }
        }
      }
    },
    "pager": { "initialOption": 25 }
  }
}`,
    },
    notes: [
      <>
        Set the sort yourself: unacknowledged first, then priority, then newest first. Check the order of
        the states in the Designer, because this has not been tested. If the table cannot put unacknowledged first, sort
        the rows in a script and use the flex-repeater version.
      </>,
      <>
        Set <C>rowStyles</C> for the other states too (<C>activeAcked</C>,{' '}
        <C>clearUnacked</C>, <C>clearAcked</C>). Ignition&rsquo;s own defaults fill the
        whole row with colour.
      </>,
      <>
        This table cannot show an embedded view in a cell. For badges and state tags
        in the row, use the flex-repeater version.
      </>,
      <>
        The tint is 6–7%, not a fill. Full saturated rows belong to the legacy
        skin, where hue codes state and lightness codes priority.
      </>,
      <>
        Acknowledging must not drop the row. Filter on state, not on{' '}
        <C>acked</C>, or the alarm vanishes while still active.
      </>,
    ],
  },

  'alarm-ribbon': {
    maps: (
      <>
        <C>ia.container.flex</C> docked above the page content, bound to the
        highest-priority unacknowledged alarm.
      </>
    ),
    styles: {
      path: 'style-classes/njord/annun/critical/style.json',
      json: `{
  "base": {
    "style": {
      "minHeight": "56px",
      "padding": "var(--njord-sp-8) var(--njord-sp-20) var(--njord-sp-8) var(--njord-sp-24)",
      "backgroundColor": "var(--njord-critical-bg)",
      "borderLeftStyle": "solid", "borderLeftWidth": "4px",
      "borderLeftColor": "var(--njord-critical)",
      "borderBottomStyle": "solid", "borderBottomWidth": "1px",
      "borderBottomColor": "var(--njord-slate-200)"
    }
  }
}`,
    },
    script: {
      label: 'Property binding → the one alarm to annunciate',
      code: `# The ribbon shows ONE alarm plus a count: priority first, then newest.
order = {"Critical": 0, "High": 1, "Medium": 2, "Low": 3, "Diagnostic": 4}

# queryStatus leaves out shelved alarms unless you ask for them.
unacked = list(system.alarm.queryStatus(state=["ActiveUnacked"]))
unacked.sort(key=lambda a: a.getActiveData().getTimestamp(), reverse=True)
unacked.sort(key=lambda a: order.get(str(a.getPriority()), 9))

if not unacked:
    return {"clear": True, "count": 0}

top = unacked[0]
return {
    "clear": False,
    "count": len(unacked) - 1,
    "level": str(top.getPriority()).lower(),
    "alarm": top.getLabel(),
    "tag":   top.getDisplayPath().toString(),
    "id":    str(top.getId()),
}`,
    },
    notes: [
      <>
        The ribbon is never hidden. When nothing is unacknowledged it collapses to
        a 30px all-clear line; binding <C>meta.visible</C>{' '}to false makes
        &ldquo;no alarms&rdquo; look identical to a broken binding.
      </>,
      <>
        Blocked (shelved) alarms stay out of the ribbon but still show under Deactivated. An alarm
        that is disabled for service never becomes active, so it is not in the query
        either.
      </>,
    ],
  },

  'bulk-bar': {
    maps: (
      <>
        <C>ia.container.flex</C> bound to the table&rsquo;s selection, with{' '}
        <C>ia.input.button</C> children.
      </>
    ),
    styles: {
      path: 'style-classes/njord/bulkbar/style.json',
      json: `{
  "base": {
    "style": {
      "display": "flex", "alignItems": "center",
      "flexWrap": "wrap", "rowGap": "var(--njord-sp-10)", "gap": "var(--njord-sp-12)",
      "padding": "var(--njord-sp-10) var(--njord-sp-16)",
      "backgroundColor": "var(--njord-ink)",
      "color": "var(--njord-white)",
      "borderRadius": "var(--njord-r-md)"
    }
  }
}`,
    },
    script: {
      label: 'Acknowledge the whole selection in one call',
      code: `# ia.display.alarmstatustable keeps its selection in selection.active.data,
# ia.display.table in selection.data. "id" is the alarm event id; check the
# name of that field in your own data first.
selected = self.getSibling("AlarmTable").props.selection.active.data
ids = [str(row["id"]) for row in selected]

system.alarm.acknowledge(ids, "Bulk ack from HMI",
                         self.session.props.auth.user.userName)
system.perspective.sendMessage("njord.toast",
    {"text": "%d alarms acknowledged" % len(ids)}, scope="session")`,
    },
    notes: [
      <>
        Bind <C>meta.visible</C> to the number of selected rows so the bar
        appears only in selection mode.
      </>,
      <>
        Always include a visible clear-selection action.
      </>,
    ],
  },

  'swipe-row': {
    maps: (
      <>
        Perspective has no built-in swipe gesture. Ship{' '}
        <C>ia.input.button</C> row actions, and add swipe only via a custom
        module.
      </>
    ),
    styles: {
      path: 'style-classes/njord/swipe/action/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-success-solid)",
      "color": "var(--njord-white)",
      "fontSize": "var(--njord-text-body)", "fontWeight": 700,
      "display": "flex", "alignItems": "center",
      "justifyContent": "flex-end",
      "paddingRight": "var(--njord-sp-20)"
    }
  }
}`,
    },
    notes: [
      <>
        This is the one component with no clean Perspective equivalent. Ship the
        visible action buttons first and treat swipe as an enhancement.
      </>,
      <>
        Because the gesture is unavailable, the row actions are not optional;
        acknowledge must be reachable as a button in the detail view and in the
        bulk bar.
      </>,
      <>
        The reveal uses <C>--njord-success-solid</C>. The bare success green is
        2.3:1 and cannot carry a white label.
      </>,
    ],
  },

  // ── Navigation ───────────────────────────────────────────────────────────
  'top-bar': {
    maps: (
      <>
        <C>ia.container.flex</C> (row) with an{' '}
        <C>ia.input.dropdown</C> for the area, the page title and the buttons.
      </>
    ),
    styles: {
      path: 'style-classes/njord/topbar/style.json',
      json: `{
  "base": {
    "style": {
      "height": "64px",
      "padding": "0 var(--njord-sp-28)",
      "backgroundColor": "var(--njord-surface)",
      "borderBottomStyle": "solid", "borderBottomWidth": "1px",
      "borderBottomColor": "var(--njord-slate-200)",
      "display": "flex", "alignItems": "center",
      "justifyContent": "space-between", "gap": "var(--njord-sp-16)"
    }
  }
}`,
    },
    view: {
      path: 'Position · the buttons on the right never shrink',
      json: `{
  "children": [
    { "meta": { "name": "Scope" },   "position": { "grow": 0, "shrink": 2, "basis": "auto" } },
    { "meta": { "name": "Crumb" },   "position": { "grow": 0, "shrink": 2, "basis": "auto" } },
    { "meta": { "name": "Title" },   "position": { "grow": 0, "shrink": 1, "basis": "auto" },
      "props": { "style": { "minWidth": "7ch", "overflow": "hidden",
                            "textOverflow": "ellipsis", "whiteSpace": "nowrap" } } },
    { "meta": { "name": "Actions" }, "position": { "grow": 0, "shrink": 0, "basis": "auto" } }
  ]
}`,
    },
    script: {
      label: 'Expression → text of the clock',
      code: `dateFormat(now(10000), "dd MMM yyyy · HH:mm")`,
    },
    notes: [
      <>
        For the two counts, use <C>system.alarm.queryStatus</C> with the states <C>ActiveUnacked</C> and{' '}
        <C>ActiveAcked</C>, and count critical and high separately.
      </>,
      <>
        From left to right: clock, search, critical count, high count, bell, notes.
      </>,
    ],
  },

  sidebar: {
    maps: (
      <>
        <C>ia.container.flex</C> (column) of <C>ia.input.button</C> components;
        not <C>ia.navigation.menutree</C>, which cannot carry the alarm badge.
      </>
    ),
    styles: {
      path: 'style-classes/njord/sb/item/style.json',
      json: `{
  "base": {
    "style": {
      "height": "38px",
      "padding": "0 var(--njord-sp-12)",
      "borderRadius": "var(--njord-r-md)",
      "backgroundColor": "transparent",
      "color": "var(--njord-slate-350)",
      "fontSize": "var(--njord-text-body)", "fontWeight": 500,
      "justifyContent": "space-between",
      "transition": "background-color .12s, color .12s"
    }
  },
  "variants": [
    { "pseudo": "hover", "style": { "backgroundColor": "var(--njord-slate-800)", "color": "var(--njord-white)" } }
  ]
}`,
    },
    view: {
      path: 'style-classes/njord/sb/item-selected/style.json',
      json: `{
  "base": {
    "style": { "backgroundColor": "var(--njord-slate-800)", "color": "var(--njord-white)" }
  }
}`,
    },
    script: {
      label: 'Unacknowledged count on the Alarms item',
      code: `# Counts UNACKNOWLEDGED only: a badge that includes acked alarms
# never clears, and a badge that never clears stops being read.
return len(system.alarm.queryStatus(state=["ActiveUnacked", "ClearUnacked"]))`,
    },
    notes: [
      <>
        The rail is dark chrome in every theme, so its muted tone is{' '}
        <C>--njord-slate-350</C>: the slate-400 used on white pages only reaches
        3.5:1 here.
      </>,
      <>
        Collapsed, the rail is 72px and the numeric badge becomes an 8px dot. The
        account flyout must open to the right of the rail at its own width, not
        inside it.
      </>,
    ],
  },

  'tab-bar': {
    maps: (
      <>
        <C>ia.container.flex</C> (row) of <C>ia.input.button</C> components pinned
        to the bottom of a mobile view. The segmented control is{' '}
        <C>ia.input.multi-state-button</C>.
      </>
    ),
    styles: {
      path: 'style-classes/njord/tabbar/style.json',
      json: `{
  "base": {
    "style": {
      "display": "flex", "alignItems": "stretch",
      "padding": "var(--njord-sp-6) var(--njord-sp-6) calc(26px + env(safe-area-inset-bottom))",
      "backgroundColor": "var(--njord-surface)",
      "borderTopStyle": "solid", "borderTopWidth": "1px",
      "borderTopColor": "var(--njord-slate-200)"
    }
  }
}`,
    },
    view: {
      path: 'style-classes/njord/seg/active/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-surface)",
      "color": "var(--njord-fg)",
      "borderRadius": "9px",
      "boxShadow": "var(--njord-shadow-sm)",
      "fontSize": "var(--njord-text-small)", "fontWeight": 600
    }
  }
}`,
    },
    notes: [
      <>
        The tab bar navigates between views; the multi-state button filters within
        one. Swapping them loses the back stack.
      </>,
      <>
        Include <C>env(safe-area-inset-bottom)</C> in the bottom padding or the
        labels sit under the home indicator.
      </>,
    ],
  },

  'page-header': {
    maps: (
      <>
        <C>ia.container.flex</C> (column): a summary row above an{' '}
        <C>ia.container.tab</C>.
      </>
    ),
    styles: {
      path: 'style-classes/njord/pagehead/summary/style.json',
      json: `{
  "base": {
    "style": {
      "fontSize": "var(--njord-text-body)",
      "lineHeight": "20px",
      "color": "var(--njord-slate-600)",
      "textWrap": "pretty",
      "minHeight": "24px",
      "display": "flex", "alignItems": "center"
    }
  }
}`,
    },
    view: {
      path: 'Position · the buttons move down when there is no room',
      json: `{
  "props": { "direction": "row", "wrap": "wrap", "justify": "space-between" },
  "children": [
    { "meta": { "name": "Summary" },
      "position": { "grow": 1, "shrink": 1, "basis": "300px" },
      "props": { "style": { "minWidth": "260px" } } },
    { "meta": { "name": "Actions" },
      "position": { "grow": 0, "shrink": 0, "basis": "auto" } }
  ]
}`,
    },
    notes: [
      <>
        Give the summary a <C>basis</C> and a <C>minWidth</C>, or the text gets one word per line on a narrow screen.
      </>,
      <>
        Do not add a title here. It is in the top bar.
      </>,
    ],
  },

  'quick-links': {
    maps: (
      <>
        <C>ia.display.flex-repeater</C> of an embedded row view, or an{' '}
        <C>ia.container.flex</C> grid of tiles.
      </>
    ),
    styles: {
      path: 'style-classes/njord/quicklink/style.json',
      json: `{
  "base": {
    "style": {
      "display": "flex", "alignItems": "center", "gap": "var(--njord-sp-14)",
      "padding": "var(--njord-sp-12) var(--njord-sp-14)",
      "backgroundColor": "var(--njord-surface)",
      "borderStyle": "solid", "borderWidth": "1px",
      "borderColor": "var(--njord-slate-200)",
      "borderRadius": "var(--njord-r-md)",
      "cursor": "pointer"
    }
  },
  "variants": [
    { "pseudo": "hover", "style": { "backgroundColor": "var(--njord-slate-50)", "borderColor": "var(--njord-slate-300)" } }
  ]
}`,
    },
    notes: [
      <>
        Put the click handler on the outer flex, not the label; the whole row is
        the target and the chevron is only a hint.
      </>,
      <>
        The subtitle is required. Without it this is a plain nav item and the
        operator has to guess what is on the other side.
      </>,
    ],
  },

  'command-palette': {
    maps: (
      <>
        <C>system.perspective.openPopup</C> with an <C>ia.input.text-field</C> over an{' '}
        <C>ia.display.flex-repeater</C> of results. The popup is not modal, so the page stays usable.
      </>
    ),
    styles: {
      path: 'style-classes/njord/search/row-selected/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-primary-bg)",
      "borderRadius": "var(--njord-r-md)",
      "padding": "var(--njord-sp-10) var(--njord-sp-10)"
    }
  }
}`,
    },
    script: {
      label: 'Session events → Keystroke event for Ctrl+K',
      code: `# Add the key in the Designer under Perspective > Session Events.
# It then works on every page.
# "bannerHeight" is a session custom property: the height of the alarm banner,
# or 0 when there is none. The top bar is 64px.
banner = self.session.custom.bannerHeight

system.perspective.openPopup("search", "Njord/Search",
    modal=False, showCloseIcon=False, draggable=False,
    position={"top": 64 + banner + 6, "right": 28, "width": 560, "height": 480},
    viewportBound=True)`,
    },
    notes: [
      <>
        Keep <C>modal=False</C>. A modal popup would block Acknowledge in the alarm banner.
      </>,
      <>
        A script that runs for every arrow key goes through the gateway and feels slow. Let users click a result or
        press Enter for the first one. For arrow keys, a small custom component module is needed.
      </>,
      <>
        Return only the results the user may open.
      </>,
      ...mobileItems(<>
        The phone uses the search bottom sheet instead.
      </>),
    ],
  },

  // ── Data ─────────────────────────────────────────────────────────────────
  'filter-tabs': {
    maps: (
      <>
        <C>ia.container.tab</C> for tabs, and <C>ia.input.multi-state-button</C> for the segmented control.
      </>
    ),
    styles: {
      path: 'style-classes/njord/tabs/active/style.json',
      json: `{
  "base": {
    "style": {
      "color": "var(--njord-primary-text)",
      "fontSize": "var(--njord-text-body)", "fontWeight": 700,
      "borderBottomStyle": "solid", "borderBottomWidth": "3px",
      "borderBottomColor": "var(--njord-primary)"
    }
  }
}`,
    },
    view: {
      path: 'Tab container',
      json: `{
  "type": "ia.container.tab",
  "props": {
    "tabs": ["Active", "Deactivated", "All alarms", "Historical", "Statistics"],
    "currentTabIndex": 0,
    "menuType": "modern",
    "tabSize": { "width": 120, "height": 40 },
    "tabStyle": {
      "active":   { "classes": "njord/tabs/active" },
      "inactive": { "classes": "njord/tabs/idle" }
    }
  }
}`,
    },
    notes: [
      <>
        The <C>modern</C> menu draws its own line under the selected tab. If you see two lines, remove the border from
        the style class.
      </>,
      <>
        The tab container has no &ldquo;more&rdquo; menu. On a narrow screen, use shorter labels or fewer tabs.
      </>,
      <>
        To show a count, put a view in the tab instead of text.
      </>,
      <>
        Style the segmented control with <C>defaultSelectedStyle</C> and <C>defaultUnselectedStyle</C>. Its values are
        numbers.
      </>,
    ],
  },

  'filter-chips': {
    maps: (
      <>
        <C>ia.display.flex-repeater</C> with one <C>ia.input.button</C> per priority.
      </>
    ),
    styles: {
      path: 'style-classes/njord/chip/base/style.json',
      json: `{
  "base": {
    "style": {
      "display": "inline-flex", "alignItems": "center", "gap": "var(--njord-sp-6)",
      "fontSize": "var(--njord-text-small)", "fontWeight": 600,
      "color": "var(--njord-fg)",
      "backgroundColor": "var(--njord-slate-100)",
      "borderStyle": "solid", "borderWidth": "1px",
      "borderColor": "var(--njord-slate-200)",
      "borderRadius": "var(--njord-r-pill)",
      "padding": "var(--njord-sp-4) var(--njord-sp-6) var(--njord-sp-4) var(--njord-sp-12)",
      "flexShrink": 0,
      "whiteSpace": "nowrap"
    }
  }
}`,
    },
    view: {
      path: 'style-classes/njord/chip/selected/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-ink)",
      "borderColor": "var(--njord-ink)",
      "color": "var(--njord-white)"
    }
  }
}`,
    },
    notes: [
      <>
        Set <C>flexShrink: 0</C> on the chip and wrap on the strip. A chip that
        shrinks clips its own nowrap label.
      </>,
      <>
        Keep the picked priorities as a list in a view custom property. An empty list means all priorities.
      </>,
    ],
  },

  'list-row': {
    maps: (
      <>
        An embedded view inside <C>ia.display.flex-repeater</C>.
      </>
    ),
    styles: {
      path: 'style-classes/njord/lrow/style.json',
      json: `{
  "base": {
    "style": {
      "display": "flex", "alignItems": "center", "gap": "var(--njord-sp-12)",
      "padding": "var(--njord-sp-14) var(--njord-sp-16)",
      "minHeight": "48px",
      "backgroundColor": "var(--njord-surface)",
      "borderBottomStyle": "solid", "borderBottomWidth": "1px",
      "borderBottomColor": "var(--njord-slate-100)",
      "cursor": "pointer"
    }
  },
  "variants": [
    { "pseudo": "active", "style": { "backgroundColor": "var(--njord-slate-50)" } }
  ]
}`,
    },
    notes: [
      <>
        If there is no room, cut the subtitle, not the title.
      </>,
      <>
        The last row has no line under it.
      </>,
    ],
  },

  'param-row': {
    maps: (
      <>
        <C>ia.container.flex</C> (row) pairing an <C>ia.display.label</C> with an{' '}
        <C>ia.input.numeric-entry-field</C>.
      </>
    ),
    styles: {
      path: 'style-classes/njord/param/changed/style.json',
      json: `{
  "base": {
    "style": {
      "color": "var(--njord-primary-text)",
      "fontWeight": 700
    }
  }
}`,
    },
    script: {
      label: 'Write · called by the button in Confirm changes',
      code: `# Project library script. "changes" is a list of {"path": ..., "label": ..., "value": ...}.
# Pass self.session.props.auth.user.userName as user.
def writeChanges(changes, comment, user):
    paths = [str(c["path"]) for c in changes]
    old = [q.value for q in system.tag.readBlocking(paths)]
    results = system.tag.writeBlocking(paths, [c["value"] for c in changes])

    failed = []
    for c, before, result in zip(changes, old, results):
        if not result.isGood():
            failed.append(c["label"])
            continue
        system.db.runPrepUpdate(
            "INSERT INTO maneuver_history (tag, old_val, new_val, comment, usr, ts) "
            "VALUES (?,?,?,?,?,CURRENT_TIMESTAMP)",
            [str(c["path"]), before, c["value"], comment, user])
    return failed          # show these to the user; the rest are written`,
    },
    notes: [
      <>
        Show a changed value in <C>--njord-primary-text</C> until it is sent.
      </>,
      <>
        Never write directly from the row. &ldquo;Apply…&rdquo; opens Confirm changes, and only that dialog writes.
      </>,
    ],
  },

  'data-table': {
    maps: (
      <>
        <C>ia.display.table</C>. Do not rebuild it from flex containers: the
        built-in table brings sorting, virtualisation and column resizing.
      </>
    ),
    styles: {
      path: 'style-classes/njord/table/header/style.json',
      json: `{
  "base": {
    "style": {
      "fontSize": "var(--njord-text-badge)", "fontWeight": 700,
      "letterSpacing": "0.8px",
      "textTransform": "uppercase",
      "color": "var(--njord-slate-500)",
      "backgroundColor": "var(--njord-slate-50)",
      "padding": "var(--njord-sp-12) var(--njord-sp-14)",
      "whiteSpace": "nowrap",
      "borderBottomStyle": "solid", "borderBottomWidth": "1px",
      "borderBottomColor": "var(--njord-slate-200)"
    }
  }
}`,
    },
    view: {
      path: 'Numeric columns are mono, tabular and right-aligned',
      json: `{
  "type": "ia.display.table",
  "props": {
    "columns": [
      { "field": "tag",   "header": { "title": "Tag" },
        "style": { "classes": "njord/tag" } },
      { "field": "value", "header": { "title": "Value", "justify": "right" },
        "justify": "right", "render": "number", "numberFormat": "0.00",
        "style": { "classes": "njord/data" } },
      { "field": "state", "header": { "title": "State" },
        "render": "view", "viewPath": "Njord/Components/Badge" }
    ],
    "pager": { "bottom": true, "activeOption": 20, "options": [20, 50, 100] },
    "emptyMessage": {
      "noData":          { "text": "No instruments here yet." },
      "noFilterResults": { "text": "No instruments match these filters." }
    }
  }
}`,
    },
    notes: [
      <>
        Set both texts in <C>emptyMessage</C>: no data, and no match for the filter.
        They are blank by default, which looks like a failed query.
      </>,
      <>
        Make two cell style classes: regular with 12px and 14px padding, compact with 6px and 12px.
      </>,
      ...mobileItems(<>
        On a mobile session use the card layout instead. A horizontally scrolling
        table on a 393px screen is unusable in a plant.
      </>),
    ],
  },

  pagination: {
    maps: (
      <>
        Built into <C>ia.display.table</C> via <C>props.pager</C>. Only build a
        custom pager when the data source is not the table.
      </>
    ),
    styles: {
      path: 'style-classes/njord/pg/active/style.json',
      json: `{
  "base": {
    "style": {
      "minWidth": "30px", "height": "30px",
      "borderRadius": "var(--njord-r-md)",
      "backgroundColor": "var(--njord-ink)",
      "color": "var(--njord-white)",
      "fontSize": "var(--njord-text-body)", "fontWeight": 600
    }
  }
}`,
    },
    view: {
      path: 'Table pager configuration',
      json: `{
  "type": "ia.display.table",
  "props": {
    "pager": {
      "top": false,
      "bottom": true,
      "options": [20, 50, 100],
      "activeOption": 20
    }
  }
}`,
    },
    notes: [
      <>
        Always show the range against the total. A page number with no total tells
        the operator nothing about how much is left. The table has no setting for
        this, so add a label such as &ldquo;51–100 of 584&rdquo; beside it.
      </>,
      <>
        The table has no &ldquo;Fit to screen&rdquo;. Work out the number of rows from the height of the view, and bind{' '}
        <C>activeOption</C> to it.
      </>,
      <>
        The rows-per-page control is a native select, so the theme must set{' '}
        <C>color-scheme</C> or the dark skin paints a light popup under light text.
      </>,
    ],
  },

  sparkline: {
    maps: (
      <>
        <C>ia.display.sparkline</C>. Inside a table, embed it in a view column.
      </>
    ),
    view: {
      path: 'Sparkline props · only the last point is marked',
      json: `{
  "type": "ia.display.sparkline",
  "props": {
    "points": [7.9, 7.8, 7.6, 7.4, 7.1, 6.8],
    "color": "var(--njord-sev-crit)",
    "width": 1.6,
    "marker": {
      "last": { "shape": "circle", "size": 5 }
    }
  }
}`,
    },
    notes: [
      <>
        Always show the number as text too.
      </>,
      <>
        If you need a scale, a limit or a tooltip, use the Trend chart.
      </>,
    ],
  },

  'trend-chart': {
    maps: (
      <>
        <C>ia.chart.powerchart</C> for the operator-facing trend, or{' '}
        <C>ia.chart.xy</C> for a fixed chart in a dialog.
      </>
    ),
    view: {
      path: 'Alarm limit as a second, dashed series',
      json: `{
  "type": "ia.chart.xy",
  "props": {
    "dataSources": { "trend": [] },
    "xAxes": [ { "name": "time", "render": "date" } ],
    "yAxes": [ { "name": "mg", "render": "value" } ],
    "series": [
      { "name": "DO", "render": "line", "xAxis": "time", "yAxis": "mg",
        "data": { "source": "trend", "x": "t", "y": "value" },
        "line": { "appearance": {
          "stroke": { "color": "var(--njord-primary)", "width": 2 } } } },
      { "name": "Low limit", "render": "line", "xAxis": "time", "yAxis": "mg",
        "data": { "source": "trend", "x": "t", "y": "lowLimit" },
        "line": { "appearance": {
          "stroke": { "color": "var(--njord-critical)", "width": 1.4, "dashArray": "5 4" } } } }
    ]
  }
}`,
    },
    script: {
      label: 'Text under the chart · describe the trend in words',
      code: `return "%s %s from %.1f to %.1f %s over %d hours%s" % (
    tagName,
    "rising" if last > first else "falling",
    first, last, units, hours,
    ", crossing the low limit" if last < loLimit else "",
)`,
    },
    notes: [
      <>
        Perspective charts have no property for a screen-reader label. Put the text in
        a visible label under the chart.
      </>,
      <>
        Thresholds are dashed and use the status ramp; the series itself is brand
        cyan or a pen colour. A series painted in a severity colour reads as
        permanently alarming.
      </>,
      <>
        Charts scale with their pane. Never set a minimum width; it breaks every
        two-pane workspace.
      </>,
    ],
  },

  'scada-symbols': {
    maps: (
      <>
        The process templates in your base project, or{' '}
        <C>ia.shapes.svg</C> with the downloaded symbols. Place them in{' '}
        <C>ia.container.coord</C>: the one place absolute geometry is correct.
        Perspective&rsquo;s own{' '}<C>ia.symbol.pump</C>, <C>valve</C>, <C>motor</C> and{' '}
        <C>vessel</C> do not match these symbols.
      </>
    ),
    script: {
      label: 'Pipe, and expressions for the symbol',
      code: `{
  "type": "ia.shapes.path",
  "props": {
    "path": "M144 112 H212",
    "fill": { "paint": "none" },
    "stroke": {
      "paint": "var(--njord-sc-pipe)",
      "width": 5,
      "linecap": "round"
    }
  }
}

/* symbol fill */
if({view.params.running}, 'var(--njord-sc-run)', 'var(--njord-sc-stop)')

/* rotation: pumps, fans and motors turn 90 degrees when stopped */
{view.params.flowAngle} + if({view.params.running}, 0, 90)

/* show the "?" on a readout when the tag quality is not good */
!isGood({view.params.value})

/* no signal from the machine: hatched symbol, grey chip, "No signal" */
if(!isGood({view.params.running}), 'nosignal',
if({view.params.running}, 'running', 'stopped'))`,
    },
    notes: [
      <>
        Fill is running or stopped only. Show an alarm with a badge on top of the symbol; do not
        bind it to the fill or the outline.
      </>,
      <>
        A value can have good quality and still be old. For tags that should change often, also
        compare the timestamp with a limit.
      </>,
      <>
        Put all pipes in one drawing at the back, then labels, then symbols.
      </>,
      <>
        Give clickable equipment a keyboard path. Perspective cannot set{' '}
        <C>role</C> or <C>aria-label</C>, and shapes cannot take focus, so put a button
        in each symbol&rsquo;s view. Mouse-only control fails WCAG 2.1.1.
      </>,
    ],
  },

  // ── Overlays ─────────────────────────────────────────────────────────────
  dialog: {
    maps: (
      <>
        <C>system.perspective.openPopup</C> with a dedicated popup view.
      </>
    ),
    styles: {
      path: 'style-classes/njord/dlg/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-surface)",
      "borderRadius": "var(--njord-r-lg)",
      "boxShadow": "var(--njord-shadow-lg)",
      "display": "flex", "flexDirection": "column",
      "overflow": "hidden"
    }
  }
}`,
    },
    script: {
      label: 'Open a dialog, and block an alarm from it',
      code: `# Open. Widths: 420, 560, 720 or 960.
system.perspective.openPopup(
    id="block-alarm",
    view="Njord/Dialogs/BlockAlarm",
    params={"alarmPath": alarmPath},
    modal=True,
    draggable=False,
    showCloseIcon=False,             # use your own ×, so it can ask "Discard changes?"
    position={"top": 90, "width": 560},
)

# Button "Block" in the dialog. Mark missing choices instead of disabling the button.
if self.view.custom.minutes is None or not self.view.custom.reason:
    self.view.custom.tried = True    # the "Required" labels are bound to this
else:
    system.alarm.shelve(path=[self.view.params.alarmPath],
                        timeoutMinutes=self.view.custom.minutes)
    system.perspective.closePopup("block-alarm")`,
    },
    notes: [
      <>
        Always send <C>timeoutMinutes</C>. Without it, Ignition blocks the alarm for 15 minutes. 0 removes the block.
      </>,
      <>
        A block always ends. To turn an alarm off with no end time, use Take out of service.
      </>,
      <>
        The function does not store a reason. Write the reason, the user and the time to your own log.
      </>,
      <>
        Leave <C>overlayDismiss</C> off when the dialog has fields. Otherwise a click outside closes it without asking.
      </>,
      <>
        Open near the top, not in the middle, so the title stays in place when the content grows.
      </>,
    ],
  },

  drawer: {
    maps: (
      <>
        <C>system.perspective.openPopup</C> positioned to the right edge, or a
        docked <C>ia.container.flex</C> for a persistent detail pane.
      </>
    ),
    styles: {
      path: 'style-classes/njord/drawer/style.json',
      json: `{
  "base": {
    "style": {
      "width": "min(440px, 94vw)",
      "height": "100%",
      "backgroundColor": "var(--njord-surface)",
      "borderLeftStyle": "solid", "borderLeftWidth": "1px",
      "borderLeftColor": "var(--njord-slate-200)",
      "boxShadow": "-12px 0 40px rgba(0,0,0,.18)",
      "display": "flex", "flexDirection": "column"
    }
  }
}`,
    },
    script: {
      label: 'Selecting another row swaps the contents · it does not reopen',
      code: `# Table selection change script. Reuse the SAME popup id so the
# drawer updates in place instead of stacking popups.
sel = self.props.selection.data
if sel:
    system.perspective.openPopup(
        id="alarm-detail",                 # same id = the drawer is updated
        view="Njord/Drawers/AlarmDetail",
        params={"alarmId": sel[0]["id"]},
        modal=False,                       # the list stays usable
        # 64 = top bar. bannerHeight = height of the alarm banner, 0 when there is none
        position={"right": 0, "bottom": 0, "width": 440,
                  "top": 64 + self.session.custom.bannerHeight},
    )`,
    },
    notes: [
      <>
        Keep <C>modal=False</C> so the list and the alarm banner stay usable.
      </>,
      <>
        Reuse one popup id. With a new id for each row, the drawers open on top of each other.
      </>,
    ],
  },

  'bottom-sheet': {
    maps: (
      <>
        <C>system.perspective.openPopup</C> anchored to the bottom, in a
        Perspective mobile session.
      </>
    ),
    styles: {
      path: 'style-classes/njord/sheet/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-surface)",
      "borderTopLeftRadius": "22px",
      "borderTopRightRadius": "22px",
      "maxHeight": "82%",
      "padding": "var(--njord-sp-8) var(--njord-sp-16) calc(20px + env(safe-area-inset-bottom))",
      "display": "flex", "flexDirection": "column"
    }
  }
}`,
    },
    script: {
      label: 'Sheet for options, centred pop for destructive confirms',
      code: `# options / picker / search → rises from the bottom
system.perspective.openPopup("sheet", "Njord/Mobile/ActionSheet",
    params={"alarmId": alarmId},
    modal=True, position={"bottom": 0, "left": 0, "right": 0},
    overlayDismiss=True)

# destructive confirm → centred, so a decision never appears where a
# dismiss swipe habitually lands
system.perspective.openPopup("confirm", "Njord/Mobile/Confirm",
    params={"title": "Disable this alarm?"},
    modal=True, overlayDismiss=False)`,
    },
    notes: [
      <>
        Cap the height at 82%. If it needs more space, make it a page.
      </>,
      <>
        Any input goes at the top of the sheet; the keyboard takes the lower half
        and a field below it is unreachable.
      </>,
    ],
  },

  toast: {
    maps: (
      <>
        <C>system.perspective.sendMessage</C> to a session-scoped listener,
        rendered by a docked view. Perspective has no built-in toast.
      </>
    ),
    styles: {
      path: 'style-classes/njord/toast/style.json',
      json: `{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-ink)",
      "color": "var(--njord-white)",
      "borderRadius": "var(--njord-r-md)",
      "padding": "var(--njord-sp-14) var(--njord-sp-16)",
      "fontSize": "var(--njord-text-body)", "fontWeight": 400,
      "boxShadow": "var(--njord-shadow-lg)",
      "display": "flex", "alignItems": "center", "gap": "var(--njord-sp-10)"
    }
  }
}`,
    },
    script: {
      label: 'Fire it with the object and the count',
      code: `system.perspective.sendMessage(
    messageType="njord.toast",
    payload={
        "text": "%d alarms blocked" % len(ids),
        "tone": "success",
        "undo": {"action": "unshelve", "paths": paths},
        "seconds": 6              # 4.2 when there is no link,
    },
    scope="session",
)`,
    },
    notes: [
      <>Name the object and the count. &ldquo;Saved&rdquo; is useless after a bulk action.</>,
      <>
        Offer Undo when the action has a reverse in Ignition: shelve and unshelve, enable and
        disable. Shelving needs the alarm paths, not the event ids.
      </>,
      <>
        Ignition cannot undo an acknowledge. Do not offer Undo for it.
      </>,
      <>
        Connection loss is not a toast. It is a persistent banner with a
        queued-write count, because it does not resolve on its own.
      </>,
    ],
  },
}
