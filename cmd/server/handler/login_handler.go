package handler

import (
	"fmt"
	"net/http"

	"github.com/labstack/echo/v5"
)

type LoginRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

// Login handles user login.
func (h *Handler) Login(c *echo.Context) error {
	req := LoginRequest{}
	if err := c.Bind(&req); err != nil {
		return echo.NewHTTPError(http.StatusBadRequest, "failed to Bind to LoginRequest")
	}

	// Check credentials.
	// TODO: Replace with DB etc.
	if req.Username != "tom" || req.Password != "123" {
		return echo.NewHTTPError(http.StatusUnauthorized, "Invalid username or password")
	}

	// Get session from the cookie store
	session, err := h.Store.Get(c.Request(), h.SessionName)
	if err != nil {
		// Discard an invalid existing cookie.
		session, _ = h.Store.New(c.Request(), h.SessionName)
	}

	// Update the session with the authenticated user information.
	session.Values["user_id"] = req.Username
	session.Values["logged_in"] = true

	if err := session.Save(c.Request(), c.Response()); err != nil {
		return echo.NewHTTPError(http.StatusInternalServerError, fmt.Sprintf("Failed to save session: %s", err.Error()))
	}

	return c.JSON(http.StatusOK, map[string]any{
		"id":       "tom",
		"username": "tom",
	})
}

// Logout handles user logout.
func (h *Handler) Logout(c *echo.Context) error {
	session, err := h.Store.Get(c.Request(), h.SessionName)
	if err != nil {
		session, _ = h.Store.New(c.Request(), h.SessionName)
	}

	session.Options.MaxAge = -1
	session.Values = make(map[any]any)

	if err := session.Save(c.Request(), c.Response()); err != nil {
		return echo.NewHTTPError(http.StatusInternalServerError, "Logout failed to save session")
	}

	return c.JSON(http.StatusOK, map[string]string{
		"message": "Logged out",
	})
}

func (h *Handler) Me(c *echo.Context) error {
	// Get user ID from the echo context.
	userID := c.Get("user_id").(string)

	// TODO: Look up user ID e.g. by calling findUserID(userID)
	if userID != "tom" {
		return echo.NewHTTPError(http.StatusNotFound, "User not found")
	}

	// TODO: For now, username and id are both "tom"
	return c.JSON(http.StatusOK, map[string]any{
		"id":       "tom",
		"username": "tom",
	})
}
