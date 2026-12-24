# mix-plugins

Три плагина для Claude Code на русском языке.

| Плагин | Что делает |
|---|---|
| `human-code` | Пишет код без лишних комментариев и шаблонного дизайна. В обычном чате даёт скрипт целиком. Сам додумывает детали для новых игр |
| `game-search` | Ищет ответ, если не уверен: страница игры, Википедия, Google, YouTube. Говорит, где нашёл, и честно признаётся, если не нашёл |
| `no-polite` | Отвечает сразу по делу, без похвалы и извинений. Плохую идею называет плохой и объясняет почему |

## Установка

В Claude Code:

```
/plugin marketplace add mix-ai-bee/mix-plugins
/plugin install human-code@mix-plugins
/plugin install game-search@mix-plugins
/plugin install no-polite@mix-plugins
```

Можно поставить только нужные. После установки начни новый чат.

`no-polite` при старте чата запускает команду `cat`, которая читает его собственный файл с правилами. Больше он ничего не запускает.

Автор: [mix](https://github.com/mix-ai-bee), делает [Mix](https://github.com/mix-ai-bee/mix) и [Максан](https://github.com/mix-ai-bee/maksan).
