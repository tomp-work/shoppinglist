package main

import (
	"encoding/base64"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/gorilla/sessions"
	"github.com/joho/godotenv"
	"github.com/labstack/echo/v5"
	"github.com/labstack/echo/v5/middleware"
	"github.com/tomp-work/shoppinglist/cmd/server/handler"
)

var store *sessions.CookieStore

const sessionName = "app_session"

func main() {

	err := godotenv.Load(".env.local")
	if err != nil {
		log.Fatal("Error loading .env file")
	}
	authKey, err := base64.StdEncoding.DecodeString(os.Getenv("COOKIE_AUTHENTICATION_KEY"))
	if err != nil {
		log.Fatal("Error loading .env file: %w", err)
	}
	encryptionKey, err := base64.StdEncoding.DecodeString(os.Getenv("COOKIE_ENCRYPTION_KEY"))
	if err != nil {
		log.Fatal("Error loading .env file: %w", err)
	}

	store = sessions.NewCookieStore([]byte(authKey), []byte(encryptionKey))
	store.Options = &sessions.Options{
		Path:     "/",
		MaxAge:   0, // Its a session cookie.
		HttpOnly: true,
		Secure:   false, // Set to true for production, HTTPS
		SameSite: http.SameSiteLaxMode,
	}

	e := echo.New()
	e.Use(middleware.RequestLogger())
	e.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins: []string{
			"http://localhost:5173",
		},
		AllowMethods: []string{
			http.MethodGet,
			http.MethodPost,
			http.MethodPut,
			http.MethodDelete,
			http.MethodOptions,
		},
		AllowHeaders: []string{
			echo.HeaderAuthorization,
			echo.HeaderOrigin,
			echo.HeaderContentType,
			echo.HeaderAccept,
			echo.HeaderXCSRFToken,
		},
		AllowCredentials: true,
	}))

	handler := handler.Handler{
		ItemMaxID: 3,
		Items: map[string]*handler.Item{
			"1": {
				Id:     "1",
				Name:   "bread",
				Picked: true,
				SeqNum: 0,
				Price:  5,
			},
			"2": {
				Id:     "2",
				Name:   "red wine",
				Picked: false,
				SeqNum: 1,
				Price:  10,
			},
			"3": {
				Id:     "3",
				Name:   "cheese",
				Picked: false,
				SeqNum: 2,
				Price:  15,
			},
		},
		ListDetails: handler.ListDetails{
			TotalPrice:    30,
			SpendingLimit: 100,
		},
		Store:       store,
		SessionName: sessionName,
	}

	// Double check ItemMaxID matches number of items in map.
	if handler.ItemMaxID != len(handler.Items) {
		panic("ItemMaxID is invalid")
	}
	// Double check totalPrice equals sum of item prices.
	expectedTotalPrice := 0
	for _, item := range handler.Items {
		expectedTotalPrice += item.Price
	}
	if handler.ListDetails.TotalPrice != expectedTotalPrice {
		panic("TotalPrice is incorrect")
	}

	// Public routes.
	e.POST("/api/login", handler.Login)

	// Protected routes are part of the api group.
	protected := e.Group("/api")
	protected.Use(authMiddleware)

	protected.GET("/me", handler.Me)

	protected.POST("/logout", handler.Logout)

	// List item routing.
	protected.GET("/item", handler.GetItemList)
	protected.POST("/item", handler.CreateItem)
	protected.DELETE("/item/:id", handler.DeleteItem)
	protected.PUT("/item/:id", handler.UpdateItem)
	protected.POST("/item/:id/up", handler.MoveItemUp)
	protected.POST("/item/:id/down", handler.MoveItemDown)
	// List details routing.
	protected.GET("/list", handler.GetListDetails)
	protected.PUT("/list", handler.UpdateListDetails)

	if err := e.Start(":1323"); err != nil {
		e.Logger.Error("failed to start server", "error", err)
	}
}

// Authentication middleware, used on protected end points.
func authMiddleware(next echo.HandlerFunc) echo.HandlerFunc {
	return func(c *echo.Context) error {
		session, err := store.Get(c.Request(), sessionName)
		if err != nil {
			return echo.NewHTTPError(http.StatusUnauthorized, fmt.Sprintf("Invalid session:%s", err.Error()))
		}

		userID, userIDOK := session.Values["user_id"].(string)
		if !userIDOK || strings.TrimSpace(userID) == "" {
			return echo.NewHTTPError(http.StatusUnauthorized, "No userID. Please log in")
		}

		loggedIn, loggedOK := session.Values["logged_in"].(bool)
		if !loggedOK || !loggedIn {
			return echo.NewHTTPError(http.StatusUnauthorized, "Not logged in. Please log in")
		}

		// Make the authenticated user available to handlers through echo context.
		c.Set("user_id", userID)
		return next(c)
	}
}
