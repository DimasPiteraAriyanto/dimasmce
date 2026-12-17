<?php if (!empty($flash_ok)): ?>
  <div class="alert alert-success alert-dismissible fade show" role="alert">
    <i class="fa fa-check-circle mr-1"></i> <?= htmlspecialchars($flash_ok, ENT_QUOTES, 'UTF-8') ?>
    <button type="button" class="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
  </div>
<?php endif; ?>
<?php if (!empty($flash_err)): ?>
  <div class="alert alert-danger alert-dismissible fade show" role="alert">
    <i class="fa fa-exclamation-triangle mr-1"></i> <?= htmlspecialchars($flash_err, ENT_QUOTES, 'UTF-8') ?>
    <button type="button" class="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
  </div>
<?php endif; ?>

<div class="card card-outline card-danger">
  <div class="card-header p-0 border-bottom-0">
    <ul class="nav nav-tabs" id="dimasfm-tabs" role="tablist">
      <li class="nav-item">
        <a class="nav-link active" id="tab-status-link" data-toggle="tab" href="#tab-status" role="tab">
          <i class="fa fa-cogs mr-1"></i> Status &amp; Auto-Install
        </a>
      </li>
      <?php if ($table_exists): ?>
      <li class="nav-item">
        <a class="nav-link" id="tab-roles-link" data-toggle="tab" href="#tab-roles" role="tab">
          <i class="fa fa-users mr-1"></i> Aturan Role (RBAC)
        </a>
      </li>
      <?php endif; ?>
    </ul>
  </div>

  <div class="card-body">
    <div class="tab-content">
      <div class="tab-pane fade show active" id="tab-status" role="tabpanel">
        <div class="row mb-4">
          <div class="col-lg col-md-4 col-sm-6 mb-3">
            <div class="border rounded p-3 text-center bg-light h-100">
              <div class="text-muted small mb-1">PHP Runtime</div>
              <div class="h6 mb-0 font-weight-bold"><?= htmlspecialchars($php_version, ENT_QUOTES, 'UTF-8') ?></div>
            </div>
          </div>
          <div class="col-lg col-md-4 col-sm-6 mb-3">
            <div class="border rounded p-3 text-center bg-light h-100">
              <div class="text-muted small mb-1">GD Image Re-encode</div>
              <span class="badge <?= $has_gd ? 'badge-success' : 'badge-danger' ?> px-2 py-1"><?= $has_gd ? 'AKTIF' : 'TIDAK AKTIF' ?></span>
            </div>
          </div>
          <div class="col-lg col-md-4 col-sm-6 mb-3">
            <div class="border rounded p-3 text-center bg-light h-100">
              <div class="text-muted small mb-1">Fileinfo MIME</div>
              <span class="badge <?= $has_fileinfo ? 'badge-success' : 'badge-danger' ?> px-2 py-1"><?= $has_fileinfo ? 'AKTIF' : 'TIDAK AKTIF' ?></span>
            </div>
          </div>
          <div class="col-lg col-md-6 col-sm-6 mb-3">
            <div class="border rounded p-3 text-center bg-light h-100">
              <div class="text-muted small mb-1">Proteksi uploads/.htaccess</div>
              <span class="badge <?= $has_htaccess ? 'badge-success' : 'badge-warning' ?> px-2 py-1"><?= $has_htaccess ? 'TERPASANG' : 'BELUM ADA' ?></span>
            </div>
          </div>
          <div class="col-lg col-md-6 col-sm-12 mb-3">
            <div class="border rounded p-3 text-center bg-light h-100">
              <div class="text-muted small mb-1">Tabel Policy DB</div>
              <span class="badge <?= $table_exists ? 'badge-success' : 'badge-warning' ?> px-2 py-1"><?= $table_exists ? 'SIAP' : 'BELUM DI-INSTALL' ?></span>
            </div>
          </div>
        </div>

        <?= form_open('cms/dimasfm_setup/install') ?>
          <button type="submit" class="btn btn-primary">
            <i class="fa fa-magic mr-1"></i>
            <?= $table_exists ? 'Sinkronkan Role &amp; Perbaiki .htaccess' : 'Auto-Install Tabel &amp; Proteksi Sekarang' ?>
          </button>
        <?= form_close() ?>
      </div>

      <?php if ($table_exists): ?>
      <div class="tab-pane fade" id="tab-roles" role="tabpanel">
        <div class="table-responsive">
          <table class="table table-bordered table-hover table-sm align-middle mb-0">
            <thead class="thead-light">
              <tr>
                <th>Role (ref_role)</th>
                <th style="width:130px;">Tampilan UI</th>
                <th style="width:155px;">Scope Folder</th>
                <th style="width:130px;">Subfolder</th>
                <th style="width:210px;">Hak Aksi</th>
                <th style="width:170px;">Tipe &amp; Maks (KB)</th>
                <th style="width:95px;" class="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <?php foreach ($roles as $r):
                $p = isset($policies[(int)$r->id_role]) ? $policies[(int)$r->id_role] : null;
                $ui = $p ? $p->ui_mode : 'compact';
                $sc = $p ? $p->scope_type : 'fixed_folder';
                $bf = $p ? $p->base_folder : 'media';
                $at = $p ? $p->allowed_types : 'image';
                $mk = $p ? (int)$p->max_file_size_kb : 2048;
              ?>
              <tr>
                <?= form_open('cms/dimasfm_setup/save_policy') ?>
                  <input type="hidden" name="id_role" value="<?= (int)$r->id_role ?>">
                  <td class="align-middle">
                    <strong><?= htmlspecialchars($r->nama_role, ENT_QUOTES, 'UTF-8') ?></strong><br>
                    <small class="text-muted">ID: <?= (int)$r->id_role ?></small>
                  </td>
                  <td class="align-middle">
                    <select name="ui_mode" class="form-control form-control-sm">
                      <option value="full" <?= $ui === 'full' ? 'selected' : '' ?>>Full</option>
                      <option value="scoped" <?= $ui === 'scoped' ? 'selected' : '' ?>>Scoped</option>
                      <option value="compact" <?= $ui === 'compact' ? 'selected' : '' ?>>Compact</option>
                    </select>
                  </td>
                  <td class="align-middle">
                    <select name="scope_type" class="form-control form-control-sm">
                      <option value="all" <?= $sc === 'all' ? 'selected' : '' ?>>Semua (Root)</option>
                      <option value="by_unit" <?= $sc === 'by_unit' ? 'selected' : '' ?>>Per Unit OPD</option>
                      <option value="fixed_folder" <?= $sc === 'fixed_folder' ? 'selected' : '' ?>>Folder Tetap</option>
                    </select>
                  </td>
                  <td class="align-middle">
                    <input type="text" name="base_folder" class="form-control form-control-sm" value="<?= htmlspecialchars($bf, ENT_QUOTES, 'UTF-8') ?>" placeholder="media">
                  </td>
                  <td class="align-middle">
                    <div class="form-check form-check-inline">
                      <input class="form-check-input" type="checkbox" name="can_upload" value="1" id="up_<?= (int)$r->id_role ?>" <?= (!$p || $p->can_upload) ? 'checked' : '' ?>>
                      <label class="form-check-label small" for="up_<?= (int)$r->id_role ?>">Upload</label>
                    </div>
                    <div class="form-check form-check-inline">
                      <input class="form-check-input" type="checkbox" name="can_mkdir" value="1" id="mk_<?= (int)$r->id_role ?>" <?= ($p && $p->can_mkdir) ? 'checked' : '' ?>>
                      <label class="form-check-label small" for="mk_<?= (int)$r->id_role ?>">Folder</label>
                    </div>
                    <div class="form-check form-check-inline">
                      <input class="form-check-input" type="checkbox" name="can_delete" value="1" id="dl_<?= (int)$r->id_role ?>" <?= ($p && $p->can_delete) ? 'checked' : '' ?>>
                      <label class="form-check-label small" for="dl_<?= (int)$r->id_role ?>">Hapus</label>
                    </div>
                  </td>
                  <td class="align-middle">
                    <select name="allowed_types" class="form-control form-control-sm mb-1">
                      <option value="image" <?= $at === 'image' ? 'selected' : '' ?>>Gambar</option>
                      <option value="document" <?= $at === 'document' ? 'selected' : '' ?>>Dokumen</option>
                      <option value="image,document" <?= $at === 'image,document' ? 'selected' : '' ?>>Gambar + Dokumen</option>
                    </select>
                    <input type="number" name="max_file_size_kb" class="form-control form-control-sm" value="<?= $mk ?>" min="128" max="20480">
                  </td>
                  <td class="align-middle text-center">
                    <button type="submit" class="btn btn-success btn-sm btn-block"><i class="fa fa-save mr-1"></i> Simpan</button>
                  </td>
                <?= form_close() ?>
              </tr>
              <?php endforeach; ?>
            </tbody>
          </table>
        </div>
      </div>
      <?php endif; ?>
    </div>
  </div>
</div>
