const blessed = require("blessed");

const GFX_NOW_PL_HEIGHT = 5;
const GFX_COL_WIDTH = "49.75%";
const GFX_KEY_HEIGHT = 10;

const EVT_SELECT_ALBUM = "selectAlbum";

class MfpTui
{
	constructor() {
		this._screen = null;
		this._title = "musicforprogramming.net";
		this._boxes = {};
		this._albumList = null;
		this._albumEntries = [];
		this._buildTui();
		this._render();
	}

	_render() {
		this._screen.render();
	}

	_buildTui() {

		var nowPlayingBoxHeight = 5,
			columnWidth = '49.75%',
			keysBoxHeight = 7;

		this._screen = blessed.screen({
			smartCSR: true,
			title: this._title
		});

		this._boxes.nowPlaying = blessed.box({
			parent: this._screen,
			top: "top",
			left: 0,
			right: 0,
			height: GFX_NOW_PL_HEIGHT,
			content: " Welcome to musicforprogramming.net\n {bold}Loading...{/bold}",
			tags: true,
			border: {
				type: "line"
			},
			style: {
				fg: "white",
				border: {
					fg: "#f0f0f0"
				}
			}
		});

		this._boxes.trackList = blessed.box({
			parent: this._screen,
			top: GFX_NOW_PL_HEIGHT,
			right: 0,
			width: GFX_COL_WIDTH,
			bottom: GFX_KEY_HEIGHT,
			content: " No album selected",
			tags: true,
			border: {
				type: "line"
			},
			style: {
				fg: "white",
				border: {
					fg: "#f0f0f0"
				}
			}
		});

		this._boxes.keys = blessed.box({
			parent: this._screen,
			right: 0,
			width: GFX_COL_WIDTH,
			height: GFX_KEY_HEIGHT,
			bottom: 0,
			content: " {bold}Controls{/bold}\n {bold}Enter{/bold}: Select album\n {bold}P{/bold}: Toggle play/pause\n {bold}R{/bold}: Toggle rain\n {bold}F{/bold}: Toggle favorite\n {bold}Q{/bold} || {bold}Ctrl + C{/bold}: Quit\n {bold}1{/bold} || {bold}2{/bold}: Select channel\n {bold}<{/bold} || {bold}>{/bold}: Decrease / increase channel volume",
			tags: true,
			border: {
				type: "line"
			},
			style: {
				fg: "white",
				border: {
					fg: "#f0f0f0"
				}
			}
		});

		this._albumList = blessed.list({
			parent: this._screen,
			width: GFX_COL_WIDTH,
			left: 0,
			top: GFX_NOW_PL_HEIGHT,
			bottom: 0,
			left: "left",
			align: "left",
			fg: "white",
			border: {
				type: "line"
			},
			selectedBg: "red",
			keys: true,
			vi: true
		});

		this._albumList.on("select", (node, index) => {
			this._onAlbumSelect(node, index);
		});

		this._screen.on("resize", () => {
			this._refreshAlbumLabels();
		});

		this._albumList.focus();
	}

	_onAlbumSelect(node, index) {
		this._albumEntries[index]?.callback();
	}

	_getAlbumInnerWidth() {
		return Math.max(0, this._albumList.width - this._albumList.iwidth);
	}

	_truncateText(text, maxLen) {
		if (text.length <= maxLen)
			return text;

		return text.slice(0, Math.max(0, maxLen - 3)) + "...";
	}

	_formatAlbumLabel(title, isFavorite, width = this._getAlbumInnerWidth()) {
		if (!isFavorite)
			return this._truncateText(title, width);

		const displayTitle = this._truncateText(title, width - 2);
		const padding = " ".repeat(Math.max(1, width - displayTitle.length - 1));
		return `${displayTitle}${padding}*`;
	}

	_refreshAlbumLabels() {
		for (let i = 0; i < this._albumEntries.length; i++) {
			const entry = this._albumEntries[i];
			this._albumList.setItem(i, this._formatAlbumLabel(entry.title, entry.isFavorite));
		}
		this._screen.render();
	}

	/**
	 * Returns the index of the currently highlighted album.
	 * @return {Number}
	 */
	getSelectedIndex() {
		return this._albumList.selected;
	}

	/**
	 * Updates the favorite indicator for an album entry at the given index.
	 * @param {Number} index
	 * @param {Boolean} isFavorite
	 * @return {Void}
	 */
	setAlbumFavorite(index, isFavorite) {
		const entry = this._albumEntries[index];
		if (!entry)
			return;

		entry.isFavorite = isFavorite;
		this._albumList.setItem(index, this._formatAlbumLabel(entry.title, entry.isFavorite));
		this._screen.render();
	}

	/**
	 * Sets hotkeys on the screen instance.
	 * @param {Array} keyArray The array of key codes to bind to.
	 * @param {Function} callback(ch, key) The callback function to call upon trigger.
	 * @return {Void}
	 */
	setKey(keyArray, callback) {
		this._screen.key(keyArray, callback);
	}

	/**
	 * Inserts an entry to the album list.
	 * @param {String} text The text to insert into the list.
	 * @param {Function} callback The function callback to execute when the new entry is selected by the user.
	 * @param {Boolean} isFavorite Whether the entry is marked as favorite.
	 * @return {Void}
	 */
	insertAlbumEntry(text, callback, isFavorite = false) {
		this._albumEntries.push({ title: text, isFavorite, callback });
		this._albumList.addItem(this._formatAlbumLabel(text, isFavorite));
		this._screen.render();
	}

	/**
	 * Sets the track list text.
	 * @param {String} text The text content to set.
	 * @return {Void}
	 */
	setTrackList(text) {
		this._boxes.trackList.content = text;
		this._screen.render();
	}

	/**
	 * Sets the current status text.
	 * @param {String} text The status text
	 * @param {Boolean} bold True for bold
	 * @param {String} volume The volume string
	 * @return {Void}
	 */
	setStatusText(text, bold, volume) {
		let status = text;
		if (bold)
			status = `{bold}${status}{/bold}`;

		this._boxes.nowPlaying.content = " Welcome to musicforprogramming.net\n " + 
			status + "\n " + volume;
		this._screen.render();
	}

	/**
	 * Selects the track for a given index.
	 * @param {Number} The index of the track to select.
	 * @return {Void}
	 */
	setSelectedTrack(idx) {
		this._albumList.select(idx);
	}
}

module.exports = MfpTui;
