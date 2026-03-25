const SETTINGS_KEY = 'launcherSettings'

const settingsPanel = document.querySelector('#settingsPanel')
const openSettingsBtn = document.querySelector('#openSettings')
const closeSettingsBtn = document.querySelector('#closeSettings')
const saveSettingsBtn = document.querySelector('#saveSettings')
const gamePathInput = document.querySelector('#gamePath')
const versionInput = document.querySelector('#launcherVersion')
const settingsStatus = document.querySelector('#settingsStatus')
const serverSelect = document.querySelector('#serverSelect')
const serverTitle = document.querySelector('#selectedServerTitle')
const playBtn = document.querySelector('#playBtn')
const progressFill = document.querySelector('#progressFill')
const progressPercent = document.querySelector('#progressPercent')
const progressLabel = document.querySelector('#progressLabel')

function readSettings() {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) {
        return {
            gamePath: 'C:\\Games\\GTA San Andreas',
            version: '1.0.0',
        }
    }

    try {
        return JSON.parse(raw)
    } catch {
        return {
            gamePath: 'C:\\Games\\GTA San Andreas',
            version: '1.0.0',
        }
    }
}

function writeSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

function toggleSettings(show) {
    settingsPanel.classList.toggle('visible', show)
    settingsPanel.setAttribute('aria-hidden', String(!show))
}

function initSettings() {
    const settings = readSettings()
    gamePathInput.value = settings.gamePath ?? ''
    versionInput.value = settings.version ?? ''
}

function initServer() {
    serverTitle.textContent = serverSelect.value
}

function startFakeUpdate() {
    progressFill.style.width = '0%'
    progressPercent.textContent = '0%'
    progressLabel.textContent = 'Проверка файлов...'

    let value = 0
    const interval = setInterval(() => {
        value += 5
        progressFill.style.width = `${value}%`
        progressPercent.textContent = `${value}%`

        if (value >= 100) {
            clearInterval(interval)
            progressLabel.textContent = 'Обновление завершено'
        }
    }, 80)
}

openSettingsBtn.addEventListener('click', () => toggleSettings(true))
closeSettingsBtn.addEventListener('click', () => toggleSettings(false))

saveSettingsBtn.addEventListener('click', () => {
    writeSettings({
        gamePath: gamePathInput.value.trim(),
        version: versionInput.value.trim(),
    })

    settingsStatus.textContent = 'Сохранено'
    setTimeout(() => {
        settingsStatus.textContent = ''
    }, 1200)
})

serverSelect.addEventListener('change', () => {
    serverTitle.textContent = serverSelect.value
})

playBtn.addEventListener('click', () => {
    startFakeUpdate()
})

initSettings()
initServer()
