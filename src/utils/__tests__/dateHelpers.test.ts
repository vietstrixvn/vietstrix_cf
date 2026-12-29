import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { datetimeLocalToISO, isoToDatetimeLocal } from '../dateHelpers';
import { formatSmartDate } from '../helpers/formatTime.helper';

describe('dateHelpers', () => {
  process.env.TZ = 'UTC';
  it('renders the same publication day on the server and in the browser', () => {
    const previous = process.env.TZ;
    try {
      for (const zone of ['UTC', 'Asia/Ho_Chi_Minh', 'America/Los_Angeles']) {
        process.env.TZ = zone;
        assert.equal(formatSmartDate('2024-12-26T20:30:17Z'), '2024/12/27');
      }
    } finally {
      process.env.TZ = previous;
    }
  });
  describe('datetimeLocalToISO', () => {
    it('should convert start date correctly', () => {
      const result = datetimeLocalToISO('2026-11-20T00:00', false);
      assert.equal(result, '2026-11-20T00:00:00Z');
    });

    it('should convert end date correctly', () => {
      const result = datetimeLocalToISO('2026-11-30T23:59', true);
      assert.equal(result, '2026-11-30T23:59:59Z');
    });

    it('should handle date without time for start date', () => {
      const result = datetimeLocalToISO('2026-11-20', false);
      assert.equal(result, '2026-11-20T00:00:00Z');
    });

    it('should handle date without time for end date', () => {
      const result = datetimeLocalToISO('2026-11-30', true);
      assert.equal(result, '2026-11-30T23:59:59Z');
    });

    it('should return current date ISO string for empty input', () => {
      const result = datetimeLocalToISO('', false);
      assert.match(result, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    });
  });

  describe('isoToDatetimeLocal', () => {
    it('should convert ISO string to datetime-local format', () => {
      const result = isoToDatetimeLocal('2026-11-20T00:00:00Z');
      assert.equal(result, '2026-11-20T00:00');
    });

    it('should handle empty string', () => {
      const result = isoToDatetimeLocal('');
      assert.equal(result, '');
    });

    it('should handle invalid date', () => {
      const result = isoToDatetimeLocal('invalid-date');
      assert.equal(result, '');
    });
  });
});
