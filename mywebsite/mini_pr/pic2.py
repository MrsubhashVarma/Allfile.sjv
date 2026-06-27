import numpy as np
import matplotlib.pyplot as plt
import matplotlib.cm as cm

# --- 1. CONFIGURATION ---
# Resolution of the canvas (pixels)
WIDTH, HEIGHT = 1920, 1080 
# Density of the flow lines (higher is denser)
DENSITY = 4
# How smooth/distorted the patterns are (lower is smoother)
WAVE_COMPLEXITY = 0.5 

# Color Scheme: 'magma', 'inferno', 'plasma', 'viridis', 'twilight_shifted'
# or custom blended palettes. 'twilight_shifted' is very hypnotic.
COLOR_MAP = 'twilight_shifted' 
BACKGROUND_COLOR = '#050505' # Slightly off-black

# --- 2. VECTOR FIELD GENERATION ---
# Create a grid of points across the canvas
# Using complex warped coordinates for extra distortion
x = np.linspace(-3 * WAVE_COMPLEXITY, 3 * WAVE_COMPLEXITY, WIDTH // 10)
y = np.linspace(-3 * WAVE_COMPLEXITY, 3 * WAVE_COMPLEXITY, HEIGHT // 10)
X, Y = np.meshgrid(x, y)

# Radius and Angle calculation (used for complex warping)
R = np.sqrt(X**2 + Y**2)
T = np.arctan2(Y, X)

# Define the complex vector field equations (dx/dt, dy/dt)
# Combining trigonometric, exponential, and distorted coordinates
# creates the swirling, unpredictable flow patterns.
U = np.sin(X + np.cos(Y * np.pi) + R * 0.5) * np.cos(Y - X**2 * 0.1)
V = np.cos(Y - np.sin(X * np.pi) + R * 0.5) * np.sin(X + Y**2 * 0.1)

# Add exponential decay from center for variety
decay = np.exp(-R**2 * 0.05)
U *= decay
V *= decay

# Normalize the vectors (optional, makes all lines similar speed)
speed = np.sqrt(U**2 + V**2)
# Prevent division by zero
speed[speed == 0] = 1e-10 
U /= speed
V /= speed

# --- 3. STREAMLINE CALCULATION & BLENDING ---
# Calculate the streamlines (smooth integration of vectors)
stream_x = X
stream_y = Y

# We will combine the flow from multiple warped spaces for complexity
# warping 1: Polar Warp
stream_x1 = R * np.sin(T + X * WAVE_COMPLEXITY)
stream_y1 = R * np.cos(T - Y * WAVE_COMPLEXITY)

# warping 2: Cartesian Distorted Warp
stream_x2 = X + 2 * np.sin(Y * 2) * np.cos(X * 0.5)
stream_y2 = Y - 2 * np.cos(X * 2) * np.sin(Y * 0.5)

# Calculate the final smooth grid positions, blending warps
grid_x = (stream_x1 + stream_x2) / 2.0
grid_y = (stream_y1 + stream_y2) / 2.0

# --- 4. AESTHETIC VISUALIZATION ---
fig, ax = plt.subplots(figsize=(WIDTH/100, HEIGHT/100), dpi=100)

# Set the background color
ax.set_facecolor(BACKGROUND_COLOR)
fig.patch.set_facecolor(BACKGROUND_COLOR)

# Generate colors based on position and complex speed
# Blending position and vector magnitude for smooth gradients
color_values = (grid_x**2 + grid_y**2 + (U*10)**2 + (V*10)**2)**0.5
# Normalize colors to the selected colormap range
norm_colors = (color_values - color_values.min()) / (color_values.max() - color_values.min())

# Create the custom colormap trajectory for smooth aesthetic
# Prefer colormaps via matplotlib.colormaps for newer versions
cmap = cm.get_cmap(COLOR_MAP)

# Draw the streamlined flow using 1D grid coordinates (required shape)
# Map the normalized color values to the colormap via `color=` argument
stream = ax.streamplot(x, y, U, V,
                       density=DENSITY,
                       color=norm_colors,
                       cmap=cmap,
                       linewidth=0.5,
                       arrowstyle='-',
                       minlength=0.1)

# --- 5. CLEANUP & SHOW ---
# Remove axes and padding for full-canvas display
ax.axis('off')
ax.margins(0)
ax.set_yticklabels([])
ax.set_xticklabels([])
plt.tight_layout(pad=0)

# Save the design automatically and close the figure (non-interactive)
out_fname = 'pic2_output.png'
plt.savefig(out_fname, bbox_inches='tight', pad_inches=0, facecolor=BACKGROUND_COLOR, dpi=100)
plt.close()
print('Saved output to', out_fname)