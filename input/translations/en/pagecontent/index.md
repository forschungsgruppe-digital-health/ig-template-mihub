This page belongs to the **preview** of the IG template `de.mihub.template`. It is not a clinical or technical guide.

The preview builds the template on its own, so that header, footer, colours and highlight boxes can be reviewed before a release. German is the default language. English is the translation.

### Highlight boxes

The template ships CSS classes for highlighted content (`ig-highlight` with `-blue`, `-green`, `-orange`, `-red`, `-grey`). Each guide decides what the colours mean. By convention orange is a warning, red is important and grey is a hint.

<div class="ig-highlight ig-highlight-blue">
<h4>Blue box</h4>
<p>Example of <code>ig-highlight-blue</code>.</p>
</div>

<div class="ig-highlight ig-highlight-green">
<h4>Green box</h4>
<p>Example of <code>ig-highlight-green</code>.</p>
</div>

<div class="ig-highlight ig-highlight-orange">
<h4>Orange box (warning)</h4>
<p>Example of <code>ig-highlight-orange</code>.</p>
</div>

<div class="ig-highlight ig-highlight-red">
<h4>Red box (important)</h4>
<p>Example of <code>ig-highlight-red</code>.</p>
</div>

<div class="ig-highlight ig-highlight-grey">
<h4>Grey box (hint)</h4>
<p>Example of <code>ig-highlight-grey</code>.</p>
</div>

### Table

| Element | Cardinality | Description |
| --- | --- | --- |
| `Patient.name` | 1..* | Example row for the table style |
| `Patient.birthDate` | 0..1 | Second example row |

An [example link](artifacts.html) shows the link colour.
