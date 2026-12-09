## Revuekitz

<small> Powered by Re:vue</small>

### 1. Overview

- "revuekitz" is a UI component library for Vue.js. I collected atomic and molecular level components based on atomic design from my site called [Re:vue](https://sh-revue.net/) and turned them into a library.  
  "revuekitz" は Vue.js 向けの UI コンポーネントライブラリです。私のサイト [Re:vue](https://sh-revue.net/) で提供していた Atomic / Molecular レベルのコンポーネントをまとめ、ライブラリ化しました。

### 2. Project Code is "Ranunculus"

- In the language of flowers, the ranunculus symbolizes radiant charm and attractiveness. This symbolism perfectly mirrors our aspiration for the revuekitz library: to bring a radiant charm to web development and empower developers to create visually appealing and highly functional interfaces effortlessly. Just as the ranunculus flower stands out with its beauty, we aim for revuekitz to stand out with its elegance and efficiency in the world of UI components.  
  花言葉で「ラナンキュラス」は輝く魅力や華やかさを象徴します。この象徴性は、revuekitz ライブラリの目指すところと完全に一致します。ウェブ開発に華やかさをもたらし、開発者が美しく機能的な UI を簡単に構築できるようにすることが目標です。ラナンキュラスの花がその華やかさで際立つように、revuekitz もその優雅さと高い効率性で際立つライブラリを目指しています。

### 3. How to Use

> [!IMPORTANT] > **Stylesheet path changed (v1.4.3~)**
> The CSS file is now `revuekitz/dist/revuekitz.css`. The old path `revuekitz/dist/style.css` still works for now, but it is deprecated and will be removed in a future major version. Please update your import.  
> CSS ファイルのパスが `revuekitz/dist/revuekitz.css` に変わりました。旧パス `revuekitz/dist/style.css` も当面は使えますが非推奨で、今後のメジャーバージョンで削除予定です。import の書き換えをお願いします。
>
> ```js
> // Before
> import 'revuekitz/dist/style.css'
> // After
> import 'revuekitz/dist/revuekitz.css'
> ```

```js
npm install revuekitz
```

When importing components

```js
import 'revuekitz/dist/revuekitz.css' // Import styles
import { BasicButton } from 'revuekitz'
```

### 4. UI Kitz

#### Buttons

- [BasicButton](https://sh-revue.net/documents/revuekitz/101_basic_button)
- [LinkButton](https://sh-revue.net/documents/revuekitz/102_link_button)
- [PushButton](https://sh-revue.net/documents/revuekitz/103_push_button)

#### Displays

- [CardFlame](https://sh-revue.net/documents/revuekitz/201_card_flame)
- [ChipText](https://sh-revue.net/documents/revuekitz/202_chip_text)
- [CustomMessage](https://sh-revue.net/documents/revuekitz/203_custom_message)
- [LoadingLoader](https://sh-revue.net/documents/revuekitz/204_loading_loader)
- [ModalDialog](https://sh-revue.net/documents/revuekitz/205_modal_dialog)
- [PageTitle](https://sh-revue.net/documents/revuekitz/206_page_title)
- [TabPanel](https://sh-revue.net/documents/revuekitz/207_tab_panel)
- [ToolTip](https://sh-revue.net/documents/revuekitz/208_tool_tip)
- [CodeSnippet](https://sh-revue.net/documents/revuekitz/209_code_snippet)

#### Fields

- [CheckBoxField](https://sh-revue.net/documents/revuekitz/301_check_box_field)
- [ColorField](https://sh-revue.net/documents/revuekitz/302_color_field)
- [DateField](https://sh-revue.net/documents/revuekitz/303_date_field)
- [FileDnd](https://sh-revue.net/documents/revuekitz/304_file_dnd)
- [FileField](https://sh-revue.net/documents/revuekitz/305_file_field)
- [MoneyField](https://sh-revue.net/documents/revuekitz/306_money_field)
- [MultiLineField](https://sh-revue.net/documents/revuekitz/307_multi_line_field)
- [NumberField](https://sh-revue.net/documents/revuekitz/308_number_field)
- [RadioField](https://sh-revue.net/documents/revuekitz/309_radio_field)
- [RangeField](https://sh-revue.net/documents/revuekitz/310_range_field)
- [SelectField](https://sh-revue.net/documents/revuekitz/311_select_field)
- [TextField](https://sh-revue.net/documents/revuekitz/312_text_field)
- [ToggleSwitch](https://sh-revue.net/documents/revuekitz/313_toggle_switch)

#### Icons

- [ImgIcon](https://sh-revue.net/documents/revuekitz/401_img_icon)
- [SvgIcon](https://sh-revue.net/documents/revuekitz/402_svg_icon)

#### Layouts

- [GridColumn](https://sh-revue.net/documents/revuekitz/501_grid_column)
- [GridRow](https://sh-revue.net/documents/revuekitz/502_grid_row)
- [LayoutFooter](https://sh-revue.net/documents/revuekitz/503_layout_footer)
- [LayoutHeader](https://sh-revue.net/documents/revuekitz/504_layout_header)
- [LayoutWrapper](https://sh-revue.net/documents/revuekitz/505_layout_wrapper)
- [NavBar](https://sh-revue.net/documents/revuekitz/506_nav_bar)
- [NavBarItem](https://sh-revue.net/documents/revuekitz/507_nav_list_item)

#### Lists

- [AccordionMenu](https://sh-revue.net/documents/revuekitz/601_accordion_menu)
- [BasicList](https://sh-revue.net/documents/revuekitz/602_basic_list)
- [BreadcrumbList](https://sh-revue.net/documents/revuekitz/603_breadcumb_list)
- [PaginateList](https://sh-revue.net/documents/revuekitz/604_paginate_list)
- [TreeList](https://sh-revue.net/documents/revuekitz/605_tree_list)
- [ToDoList](https://sh-revue.net/documents/revuekitz/606_to_do_list)

#### Tables

- [DataTable](https://sh-revue.net/documents/revuekitz/701_data_table)
- [EditableTable](https://sh-revue.net/documents/revuekitz/702_editable_table)

#### Calendars

- [EventCalendar](https://sh-revue.net/documents/revuekitz/801_event_calendar)

### 5. Release Note

#### # Updates in v1.5.0

<small>Released on 2026-12-09</small>

##### CodeSnippet (New)

- New component that shows a code block with a language label and a copy button. It emits `copied` with the copied text, or `error` when copying fails. Use `wrap` to wrap long lines, and `headerStyle` / `bodyStyle` to style the header and the code area.
  言語ラベルとコピーボタン付きでコードを表示するコンポーネントを追加しました。コピーに成功すると`copied`（コピーした文字列）、失敗すると`error`を送ります。`wrap`を指定すると長い行を折り返します。`headerStyle` / `bodyStyle`でヘッダーとコード部分のスタイルを指定できます。

##### EditableTable (New)

- New table whose cells can be edited directly. Rows can be added and removed, and the row data is bound with `v-model`. Each cell uses a RevueKitz field (TextField / NumberField / DateField / MultiLineField) according to the column `type`. The `EditableTableColumn` and `EditableTableRow` types are exported.
  セルを直接編集できるテーブルを追加しました。行の追加・削除ができ、行のデータは`v-model`でつながります。各セルには列の`type`に応じて RevueKitz の Field（TextField / NumberField / DateField / MultiLineField）が使われます。型`EditableTableColumn`・`EditableTableRow`もexportしています。

##### NumberField (Fix)

- `update:modelValue` now emits a number instead of a string. When the field is cleared, it emits `''`.
  `update:modelValue`が文字列ではなく数値を送るようにしました。空欄にしたときは`''`を送ります。

- `modelValue` now accepts `''` to represent an empty field, without a type warning.
  `modelValue`に`''`（空欄）を渡せるようにしました。型の警告は出ません。

- **Behavior change:** The value is now updated while typing. Previously it was updated only when the field lost focus.
  **動作の変更：** 入力するたびに値が更新されるようになりました。これまでは入力欄からフォーカスが外れたときだけ更新されていました。

##### MultiLineField (Change)

- Extra attributes such as `aria-label` and `data-*` are now passed to the `<textarea>` instead of the wrapper `<div>`.
  `aria-label`や`data-*`などの属性が、外側の`<div>`ではなく`<textarea>`に付くようになりました。

##### SelectField (Fix)

- Fixed `isReadonly` not preventing the selection from changing. The selection now stays as it is, and `update:modelValue` is not emitted.
  `isReadonly`を指定しても選択を変更できてしまう不具合を修正しました。選択はそのまま変わらず、`update:modelValue`も送られません。

##### CustomMessage (Fix)

- Fixed the auto-hide timer (`duration`) being left running after the component was removed. The timer is now cleared on unmount.
  `duration`による自動非表示のタイマーが、コンポーネントが外れたあとも残っていた不具合を修正しました。アンマウント時にタイマーを止めます。

##### SelectField / AccordionMenu (Change)

- **Behavior change:** The default texts are now in English. SelectField shows `Please select` instead of `選択してください`, and the AccordionMenu sample titles are `List 1` / `List 2`. To keep the previous text, set `initText="選択してください"` on SelectField.
  **動作の変更：** 初期値の文字を英語にしました。SelectFieldは`選択してください`ではなく`Please select`を表示し、AccordionMenuのサンプルのタイトルは`List 1` / `List 2`になります。以前の表示のままにしたい場合は、SelectFieldに`initText="選択してください"`を指定してください。

##### LoadingLoader (Change)

- Added the `show` prop so the parent can control when the overlay is displayed (for example, while an API request is running).
  `show`を追加し、オーバーレイの表示・非表示を親から切り替えられるようにしました（API通信中だけ表示する、など）。

- Added the `delay` prop (milliseconds). The overlay appears only if loading is still in progress after this time, which prevents flicker on quick operations.
  `delay`（ミリ秒）を追加しました。指定した時間が過ぎてもまだ読み込み中のときだけ表示するので、すぐ終わる処理でのちらつきを防げます。

- **Behavior change:** Without `show`, the overlay now stays until the page `load` event. Previously it disappeared almost immediately after mounting, so it was rarely visible.
  **動作の変更：** `show`を指定しない場合、ページの`load`イベントまで表示するようになりました。これまではマウント直後にほぼ一瞬で消えていたため、ほとんど表示されていませんでした。

- The overlay now fades in and out.
  表示・非表示がフェードで切り替わるようになりました。

##### Internal / 内部の変更

- Added tests so that line, statement, branch and function coverage of all components is 100%. `npm run test:coverage` shows the coverage and fails if it drops below 100%.
  全コンポーネントの行・文・分岐・関数のカバレッジが100%になるようテストを追加しました。`npm run test:coverage`でカバレッジを表示し、100%を下回ると失敗します。

- Removed unused code in FileDnd and DataTable (no behavior change).
  FileDndとDataTableの使われていないコードを削除しました（動作の変更はありません）。
