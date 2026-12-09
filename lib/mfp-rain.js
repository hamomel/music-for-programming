const Player = require("./mfp-player.js");
const endPoint = "https://media.rainymood.com/0.m4a";

const VOLUME_STEP = 0.1;

class MfpRain {
	constructor(initialVolume = 0.5) {
		this._player = new Player(initialVolume);
		this._playing = false;
		this._isPaused = false;
	}

	/**
	 * @return {Boolean} Whether the rain is active or not.
	 */
	isActive() {
		return this._playing;
	}

	/**
	 * Begins playing the rain stream.
	 * @param {Function} callback The callback function to perform after playback starts.
	 * @return {Void}
	 */
	play(callback) {
		if (this._playing)
			return;

		if (this._isPaused) {
			this._player.resume();
		} else {
			this._player.play(endPoint);
			// restart player to make rain infinite
			this._player.onEndCallback = () => {
				this._player.stop();
				this._player.play(endPoint);
			};
		}
		this._isPaused = false;
		this._playing = true;

		if (typeof callback === "function")
			callback();
	}

	/**
	 * Pauses the rain stream.
	 * @param {Function} callback The callback function to perform after playback pauses.
	 * @return {Void}
	 */
	pause(callback) {
		if (!this._playing)
			return;

		this._player.pause();
		this._playing = false;
		this._isPaused = true;

		if (typeof callback === "function")
			callback();
	}

	/**
	 * Toggles the rain stream.
	 * @param {Function} callback The callback function to perform after playback toggles.
	 * @return {Void}
	 */
	toggle(callback) {
		if (this._playing)
			this.pause(callback);
		else
			this.play(callback);
	}

	/**
	 * Gets the current rain volume.
	 * @return {Float} The level of rain volume.
	 */
	getVolume() {
		return this._player.getVolume();
	}

	/**
	 * Sets the current rain volume.
	 * @param {Float} level The level of rain volume.
	 * @return {Void}
	 */
	setVolume(level) {
		this._player.setVolume(level);
	}

	/**
	 * Increase the current volume by VOLUME_STEP
	 * @return {Void}
	 */
	increaseVolume() {
		this.setVolume(this.getVolume() + VOLUME_STEP);
	}

	/**
	 * Decrease the current volume by VOLUME_STEP
	 * @return {Void}
	 */
	decreaseVolume() {
		this.setVolume(this.getVolume() - VOLUME_STEP);
	}
}

module.exports = MfpRain;
