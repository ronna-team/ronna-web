<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** Telegram answered no; the code is its HTTP status. 400 is about this one message, any other about all of them. */
final class TelegramError extends \RuntimeException
{
}
