# xyij: Understanding xy and ij Indexing Without Getting Transposed

The notation **xyij** is best read as a mnemonic, not as a single coordinate. It reminds us that two indexing languages are often mixed together:

- **xy indexing** — Cartesian/image-style coordinates: `x` horizontal, `y` vertical.
- **ij indexing** — matrix/array-style indices: `i` row, `j` column.

The essential rule is simple:

> **x and j move horizontally across columns.  
> y and i move vertically across rows.**

So the pairing is **x ↔ j** and **y ↔ i**. Once that is clear, most “transposed” bugs become much easier to diagnose.

## 1. xy indexing and ij indexing

### xy indexing

In ordinary Cartesian coordinates, a point is written as `(x, y)`:

- `x` increases to the right.
- `y` increases upward.

In images and screen graphics, the same `(x, y)` idea is often used, but `y` may increase **downward** because the origin is at the top-left. That is a direction convention, not a different meaning: `x` is still the horizontal/column coordinate, and `y` is still the vertical/row coordinate.

So in image-like arrays:

```text
x → column
y → row
```

but be careful about the origin and direction.

### ij indexing

In matrix notation, an element is written as `A[i, j]` or `A_ij`:

- `i` is the **row** index.
- `j` is the **column** index.

In most programming languages, arrays are accessed as:

```python
A[row, column]   # i, j
```

So `i` selects a row, and `j` selects a column.

### The bridge between them

The conversion is:

```text
x  ↔  j     horizontal / column
y  ↔  i     vertical   / row
```

For a simple top-left-origin image array:

```python
pixel = image[y, x]      # row = y, column = x
value = matrix[i, j]     # row = i, column = j
```

So `x` corresponds to `j`, and `y` corresponds to `i`.

If the coordinate system has a bottom-left origin, you also need a flip:

```python
row = height - 1 - y
col = x
pixel = image[row, col]
```

The pairing `x ↔ j`, `y ↔ i` remains true; only the origin and direction change.

## 2. Why a row number is on a column, and vice versa

A common source of confusion is this:

> Row numbers appear in a column, and column numbers appear in a row.

That sounds backwards, but it is exactly how tables and matrices are drawn.

- **Row numbers** label the vertical axis. They are usually printed down the left side — that is, in a **column**.
- **Column numbers** label the horizontal axis. They are usually printed across the top — that is, in a **row**.

So the label for a row is placed in a column, and the label for a column is placed in a row. The labels live along the opposite axis from the thing they name.

This is also why the phrase “row number is on a column” is not a contradiction. A row itself is horizontal, but its **number** is a vertical-axis coordinate. A column itself is vertical, but its **number** is a horizontal-axis coordinate.

In `ij` terms:

```text
i = row number = vertical coordinate
j = column number = horizontal coordinate
```

In `xy` terms:

```text
y = row number = vertical coordinate
x = column number = horizontal coordinate
```

Thus:

```text
row number  → y or i
column number → x or j
```

A row number is not an `x` coordinate. A column number is not a `y` coordinate. That is the core of the `xyij` mnemonic.

## Quick reference table

| Symbol | Axis       | Selects | Typical direction          |
| ------ | ---------- | ------- | -------------------------- |
| `x`    | horizontal | column  | right                      |
| `j`    | horizontal | column  | right                      |
| `y`    | vertical   | row     | up in math, down in images |
| `i`    | vertical   | row     | down in matrices/images    |

And the equivalences are:

```text
x ≈ j
y ≈ i
```

with adjustments for origin, direction, and 0-based vs. 1-based indexing.

## Common pitfalls

1. **Swapping `x` and `y` in image arrays.**  
   In NumPy/OpenCV-style arrays, the first index is usually the row, so `image[y, x]` is common, not `image[x, y]`.

2. **Forgetting the y-axis direction.**  
   Cartesian plots usually have `y` up; images usually have `y` down.

3. **Confusing row-major memory with index order.**  
   C and NumPy are row-major in memory, but the logical index order is still `[row, column]`. MATLAB is column-major in memory, but `A(i, j)` still means row `i`, column `j`.

4. **Mixing 0-based and 1-based conventions.**  
   Programming arrays usually start at `0`; mathematical matrices often start at `1`.

5. **Assuming “row number” means horizontal position.**  
   A row is horizontal, but the row **number** is a vertical coordinate. That is exactly the “row number is on a column” effect.

## Conclusion

The `xyij` idea is a compact way to remember two coordinate systems at once:

```text
x = horizontal = column = j
y = vertical   = row    = i
```

So `xy` and `ij` are not enemies; they are two views of the same grid. The key is to remember that **x pairs with j**, **y pairs with i**, and that row numbers are vertical-axis labels even though they are printed in a column. Once you keep that mapping in mind, transposition errors become much less mysterious.
