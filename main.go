package main

import (
	"compress/gzip"
	"fmt"
	"log"
	"mime"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"time"
	"unicode/utf8"
)

// Une adresse e-mail simple : du texte, un @, du texte, un point, du texte.
var emailFormat = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]+$`)

func main() {
	http.HandleFunc("/", servePage)

	http.HandleFunc("POST /contact", handleContact)

	log.Println("Site disponible sur http://localhost:8080")

	// Démarre le serveur. En cas d'erreur (port déjà utilisé...), on l'affiche.
	log.Fatal(http.ListenAndServe("localhost:8080", nil))
}

// ---------- Version optimisée ----------

// siteFiles relie chaque adresse du site à son fichier dans "static".
// Ajoute ici les nouvelles pages pour qu'elles soient optimisées aussi.
var siteFiles = map[string]string{
	"/":          "index.html",
	"/cv.html":   "cv.html",
	"/style.css": "style.css",
	"/script.js": "script.js",
}

// otherFiles envoie les autres fichiers (comme cv.pdf) sans les modifier.
var otherFiles = http.FileServer(http.Dir("static"))

// servePage envoie un fichier du site en version légère : minifiée, puis compressée (gzip).
// Les fichiers du dossier "static" ne sont jamais modifiés : ils restent indentés.
func servePage(w http.ResponseWriter, r *http.Request) {
	name, found := siteFiles[r.URL.Path]
	if !found {
		otherFiles.ServeHTTP(w, r)
		return
	}

	content, err := os.ReadFile(filepath.Join("static", name))
	if err != nil {
		log.Println("Fichier illisible :", err)
		http.Error(w, "La page n'a pas pu être lue.", http.StatusInternalServerError)
		return
	}
	small := minify(name, string(content))

	w.Header().Set("Content-Type", mime.TypeByExtension(filepath.Ext(name)))
	w.Header().Set("Vary", "Accept-Encoding")
	if !strings.Contains(r.Header.Get("Accept-Encoding"), "gzip") {
		fmt.Fprint(w, small)
		return
	}

	w.Header().Set("Content-Encoding", "gzip")
	compressed := gzip.NewWriter(w)
	defer compressed.Close()
	fmt.Fprint(compressed, small)
}

var (
	htmlComment = regexp.MustCompile(`(?s)<!--.*?-->`)
	cssComment  = regexp.MustCompile(`(?s)/\*.*?\*/`)
	spaces      = regexp.MustCompile(`\s+`)
	cssSpaces   = regexp.MustCompile(`\s*([{};,])\s*`)

	// shortcut: un texte JavaScript contenant " // " serait coupé,
	// utiliser un vrai minifieur si ça arrive.
	jsComment = regexp.MustCompile(`(^|\s)// .*$`)
)

// minify enlève les commentaires et les espaces inutiles.
func minify(name, text string) string {
	if filepath.Ext(name) == ".css" {
		text = cssComment.ReplaceAllString(text, "")
		text = spaces.ReplaceAllString(text, " ")
		text = cssSpaces.ReplaceAllString(text, "$1")
		text = strings.ReplaceAll(text, ": ", ":")
		return strings.TrimSpace(strings.ReplaceAll(text, ";}", "}"))
	}

	// HTML et JavaScript : on nettoie ligne par ligne
	text = htmlComment.ReplaceAllString(text, "")
	var lines []string
	for _, line := range strings.Split(text, "\n") {
		line = strings.TrimSpace(jsComment.ReplaceAllString(strings.TrimSpace(line), ""))
		if line != "" {
			lines = append(lines, line)
		}
	}
	return strings.Join(lines, "\n")
}

// ---------- Formulaire de contact ----------

// contactError renvoie un message d'erreur, ou "" si tout est correct.
// Le navigateur vérifie déjà les champs, mais on peut contourner le JavaScript :
// le serveur doit donc toujours vérifier aussi.
func contactError(name, email, message string) string {
	if utf8.RuneCountInString(name) < 2 {
		return "Le nom doit contenir au moins 2 caractères."
	}
	if !emailFormat.MatchString(email) {
		return "L'adresse e-mail n'est pas valide."
	}
	if utf8.RuneCountInString(message) < 10 {
		return "Le message doit contenir au moins 10 caractères."
	}
	return ""
}

func handleContact(w http.ResponseWriter, r *http.Request) {
	// On refuse les envois de plus de 64 Ko.
	r.Body = http.MaxBytesReader(w, r.Body, 64*1024)
	if err := r.ParseForm(); err != nil {
		http.Error(w, "Le formulaire n'a pas pu être lu.", http.StatusBadRequest)
		return
	}

	name := strings.TrimSpace(r.PostForm.Get("name"))
	email := strings.TrimSpace(r.PostForm.Get("email"))
	message := strings.TrimSpace(r.PostForm.Get("message"))

	if problem := contactError(name, email, message); problem != "" {
		http.Error(w, problem, http.StatusBadRequest)
		return
	}

	if err := saveMessage(name, email, message); err != nil {
		log.Println("Message non enregistré :", err)
		http.Error(w, "Le message n'a pas pu être enregistré.", http.StatusInternalServerError)
		return
	}
	fmt.Fprint(w, "Merci, ton message a bien été envoyé !")
}

// saveMessage ajoute le message à la fin du fichier réponsemail.txt.
func saveMessage(name, email, message string) error {
	file, err := os.OpenFile("réponsemail.txt", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0600)
	if err != nil {
		return err
	}
	defer file.Close()

	date := time.Now().Format("02/01/2006 15:04")
	_, err = fmt.Fprintf(file, "Date : %s\nNom : %s\nE-mail : %s\nMessage : %s\n----------\n", date, name, email, message)
	return err
}
