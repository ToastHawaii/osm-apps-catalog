import assert from "node:assert/strict";
import test from "node:test";
import eld from "eld";

import {
  getGitHubDescriptionForMode,
  getGitHubDescriptionSourceLanguage,
  getReliableGitHubDescriptionLanguage,
} from "../actions/lib/crawler/gitHubDescription.ts";

await eld.load("large");

test("reliably detected English stays in the English catalog", () => {
  const language = getReliableGitHubDescriptionLanguage(
    eld.detect(
      "This repository provides an offline map application for hiking and navigation.",
    ),
  );

  assert.equal(language, "en");
  assert.equal(
    getGitHubDescriptionForMode("English description", language, "english"),
    "English description",
  );
  assert.equal(
    getGitHubDescriptionForMode("English description", language, "localized"),
    "",
  );
  assert.equal(getGitHubDescriptionSourceLanguage(language), "en");
});

test("reliably detected non-English moves to its localized catalog", () => {
  const language = getReliableGitHubDescriptionLanguage(
    eld.detect(
      "Diese Anwendung bietet Offline-Karten für Wanderungen und Navigation.",
    ),
  );

  assert.equal(language, "de");
  assert.equal(
    getGitHubDescriptionForMode("Deutsche Beschreibung", language, "english"),
    "",
  );
  assert.equal(
    getGitHubDescriptionForMode("Deutsche Beschreibung", language, "localized"),
    "Deutsche Beschreibung",
  );
  assert.equal(getGitHubDescriptionSourceLanguage(language), "de");
});

test("unknown or unreliable detection is not assigned to a catalog language", () => {
  const language = getReliableGitHubDescriptionLanguage(eld.detect("Map"));

  assert.equal(language, undefined);
  assert.equal(
    getGitHubDescriptionForMode(
      "Short or ambiguous description",
      language,
      "english",
    ),
    "",
  );
  assert.equal(
    getGitHubDescriptionForMode(
      "Short or ambiguous description",
      language,
      "localized",
    ),
    "",
  );
  assert.equal(getGitHubDescriptionSourceLanguage(language), "");
});
