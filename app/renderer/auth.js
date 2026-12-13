/*
* Vieb - Vim Inspired Electron Browser
* Copyright (C) 2019-2026 Jelmer van Arnhem
*
* This program is free software: you can redistribute it and/or modify
* it under the terms of the GNU General Public License as published by
* the Free Software Foundation, either version 3 of the License, or
* (at your option) any later version.
*
* This program is distributed in the hope that it will be useful,
* but WITHOUT ANY WARRANTY; without even the implied warranty of
* MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
* GNU General Public License for more details.
*
* You should have received a copy of the GNU General Public License
* along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

/* eslint-disable jsdoc/check-tag-names*/

import {contextBridge, ipcRenderer} from "electron"

/**
 * @typedef {{
 *     displayName?: string,
 *     rpId?: string,
 *     discoverable: boolean,
 *     userHandle?: string,
 *     credentialId: string,
 *     counter: number,
 *     value: string,
 *     algorithm: string,
 *     curve: string
 * }} Passkey
 */

class AuthProvider {
    requiresUnlock = true

    supportsPasskeys = false

    constructor() {
        if (new.target === AuthProvider) {
            throw new Error("AuthProvider must not be used directly")
        }
    }

    /* The function must matche the standard signature. */
    /* eslint-disable require-await */
    /**
     * Lists all accounts that match a given uri.
     * @param {string} uri
     * @returns {Promise<{properties: {
     *     username?: string, passkey?: Passkey, refrence: string}}[]>}
     * @rejects {Error} Not implemented.
     */
    async getAccounts(uri) {
        throw new Error(`${this.constructor.name} is not fully implemented`)
    }

    /**
     * Gets a password.
     * @param {string} refrence
     * @rejects {Error} Not implemented.
     */
    async getPassword(refrence) {
        throw new Error(`${this.constructor.name} is not fully implemented`)
    }

    /**
     * Unlocks the vault.
     * @param {string} password
     * @rejects {Error} Not implemented.
     */
    async unlock(password) {
        if (!this.requiresUnlock) {
            return
        }
        throw new Error(`${this.constructor.name} is not fully implemented`)
    }

    /* eslint-enable require-await */
}
class MPWAuthProvider extends AuthProvider {

}
