const fs = require("fs");
const os = require("os");
const path = require("path");

/**
 * Returns the default per-user path for storing favorites.
 * @return {String}
 */
function getDefaultFilePath() {
	const baseDir = process.platform === "win32"
		? (process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming"))
		: (process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"));

	return path.join(baseDir, "music-for-programming", "favorites.json");
}

class MfpFavorites {
	/**
	 * @param {String} filePath Optional path override for storing favorites.
	 */
	constructor(filePath = getDefaultFilePath()) {
		this._filePath = filePath;
		this._favorites = new Set();
		this._load();
	}

	_load() {
		try {
			const raw = fs.readFileSync(this._filePath, "utf8");
			const { favorites } = JSON.parse(raw);
			if (Array.isArray(favorites)) {
				this._favorites = new Set(favorites);
			}
		} catch (e) {
			// Keep an empty set if the file doesn't exist or cannot be parsed.
		}
	}

	_save() {
		try {
			fs.mkdirSync(path.dirname(this._filePath), { recursive: true });
			const payload = JSON.stringify({
				version: 1,
				favorites: Array.from(this._favorites)
			}, null, 2) + "\n";

			fs.writeFileSync(this._filePath, payload, "utf8");
		} catch (e) {
			// Fail silently on I/O errors so playback is never disrupted.
		}
	}

	/**
	 * Checks whether a track ID is favorited.
	 * @param {String} id
	 * @return {Boolean}
	 */
	isFavorite(id) {
		return this._favorites.has(id);
	}

	/**
	 * Toggles the favorite state of a track ID and persists the change.
	 * @param {String} id
	 * @return {Boolean} The updated favorite state.
	 */
	toggle(id) {
		if (this._favorites.has(id)) {
			this._favorites.delete(id);
		} else {
			this._favorites.add(id);
		}

		this._save();
		return this._favorites.has(id);
	}
}

module.exports = MfpFavorites;
